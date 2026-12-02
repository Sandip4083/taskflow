import mongoose from 'mongoose';
import './config/env.js';
import { connectDB } from './config/db.js';
import { User } from './models/User.js';
import { Project } from './models/Project.js';
import { Task } from './models/Task.js';
import { Subtask } from './models/Subtask.js';
import { Comment } from './models/Comment.js';

const DEMO_USER = {
  name: 'Alex Rivera',
  email: process.env.DEMO_USER_EMAIL || 'demo@taskflow.app',
  password: process.env.DEMO_USER_PASSWORD || 'DemoPass123!',
};

const DEMO_PROJECT = {
  name: 'Product Launch Q2',
  description: 'Sample workspace with tasks across Todo, In Progress, and Done.',
};

function daysFromNow(offsetDays: number): Date {
  const date = new Date();
  date.setHours(12, 0, 0, 0);
  date.setDate(date.getDate() + offsetDays);
  return date;
}

const DEMO_TASKS: Array<{
  title: string;
  description: string;
  status: 'todo' | 'in_progress' | 'done';
  priority: 'low' | 'medium' | 'high';
  dueOffsetDays: number;
}> = [
  {
    title: 'Audit mobile navigation breakpoints',
    description: 'Check Kanban column scrolling and modal spacing on 375px viewports.',
    status: 'todo',
    priority: 'high',
    dueOffsetDays: 2,
  },
  {
    title: 'Review accessibility contrast on dark theme',
    description: 'Verify badge, muted text, and border contrast ratios against WCAG AA.',
    status: 'todo',
    priority: 'high',
    dueOffsetDays: -1,
  },
  {
    title: 'Set up automated database backups',
    description: 'Schedule daily snapshots and document restore procedure.',
    status: 'todo',
    priority: 'medium',
    dueOffsetDays: 5,
  },
  {
    title: 'Write onboarding guide for new teammates',
    description: 'Cover workspace setup, project invites, and task status conventions.',
    status: 'todo',
    priority: 'low',
    dueOffsetDays: 9,
  },
  {
    title: 'Implement team member invite flow',
    description: 'Connect member modal to user lookup and project membership endpoints.',
    status: 'in_progress',
    priority: 'high',
    dueOffsetDays: 1,
  },
  {
    title: 'Persist Kanban card ordering',
    description: 'Save intra-column drag-and-drop position updates to the backend.',
    status: 'in_progress',
    priority: 'medium',
    dueOffsetDays: 3,
  },
  {
    title: 'Optimize dashboard analytics queries',
    description: 'Combine overview and weekly productivity metrics for faster loads.',
    status: 'in_progress',
    priority: 'medium',
    dueOffsetDays: 4,
  },
  {
    title: 'Configure JWT authentication & hashing',
    description: 'Set up registration, login, and bcrypt password verification.',
    status: 'done',
    priority: 'high',
    dueOffsetDays: -5,
  },
  {
    title: 'Design responsive project cards grid',
    description: 'Build project listing cards with search filtering and creation form.',
    status: 'done',
    priority: 'medium',
    dueOffsetDays: -3,
  },
  {
    title: 'Create REST endpoints for tasks & subtasks',
    description: 'Add CRUD routes and validation for project tasks and checklists.',
    status: 'done',
    priority: 'low',
    dueOffsetDays: -2,
  },
];

async function seed() {
  try {
    await connectDB();

    let user = await User.findOne({ email: DEMO_USER.email });
    if (!user) {
      user = await User.create({
        name: DEMO_USER.name,
        email: DEMO_USER.email,
        password: DEMO_USER.password,
        role: 'member',
      });
      console.log(`Created demo user: ${user.email}`);
    } else {
      user.name = DEMO_USER.name;
      user.password = DEMO_USER.password;
      await user.save();
      console.log(`Updated existing demo user: ${user.email}`);
    }

    // Remove previous seeded project and its dependent records so re-seeding stays idempotent
    const existingProjects = await Project.find({
      owner: user._id,
      name: DEMO_PROJECT.name,
    });

    if (existingProjects.length > 0) {
      const existingProjectIds = existingProjects.map((p) => p._id);
      const existingTasks = await Task.find({ project: { $in: existingProjectIds } }).select('_id');
      const existingTaskIds = existingTasks.map((t) => t._id);

      if (existingTaskIds.length > 0) {
        await Subtask.deleteMany({ task: { $in: existingTaskIds } });
        await Comment.deleteMany({ task: { $in: existingTaskIds } });
        await Task.deleteMany({ _id: { $in: existingTaskIds } });
      }
      await Project.deleteMany({ _id: { $in: existingProjectIds } });
    }

    const project = await Project.create({
      name: DEMO_PROJECT.name,
      description: DEMO_PROJECT.description,
      owner: user._id,
      members: [user._id],
    });

    const now = new Date();
    const tasksToInsert = DEMO_TASKS.map((t) => ({
      title: t.title,
      description: t.description,
      status: t.status,
      priority: t.priority,
      project: project._id,
      assignee: user._id,
      dueDate: daysFromNow(t.dueOffsetDays),
      activityLog: [
        {
          action: 'created',
          user: user._id,
          timestamp: now,
          details: `Task "${t.title}" created`,
        },
      ],
    }));

    const insertedTasks = await Task.insertMany(tasksToInsert);

    console.log(`Seeded project "${project.name}" with ${insertedTasks.length} tasks.`);
    console.log(`Demo login -> Email: ${DEMO_USER.email} | Password: ${DEMO_USER.password}`);
  } catch (error) {
    console.error('Seed failed:', error);
    process.exitCode = 1;
  } finally {
    await mongoose.disconnect();
  }
}

seed();
