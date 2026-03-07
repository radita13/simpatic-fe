'use client';

import { GraduationCap, Stethoscope, Settings2, CheckCircle2 } from 'lucide-react';

const content = [
  {
    icon: <GraduationCap className='text-brand-primary text-3xl' />,
    title: 'For Students',
    description:
      'Track your clinical rotations, submit logbooks instantly, view real-time assessment progress, and manage your portfolio all in one place.',
    bgColor: 'bg-blue-50',
    iconColor: 'text-brand-primary',
    checks: ['Clinical Rotation Schedule', 'Logbook & Portfolio Submission'],
  },
  {
    icon: <Stethoscope className='text-3xl text-purple-600' />,
    title: 'For Lecturers',
    description:
      'Streamline assessments with digital grading tools. Monitor student attendance and provide instant feedback on clinical competencies.',
    bgColor: 'bg-purple-50',
    iconColor: 'text-purple-600',
    checks: ['Digital Assessment Dashboard', 'Real-time Student Monitoring'],
  },
  {
    icon: <Settings2 className='text-brand-warning text-3xl' />,
    title: 'For Administrators',
    description:
      'Oversee the entire academic process. Manage users, generate comprehensive reports, and configure system-wide settings effortlessly.',
    bgColor: 'bg-orange-50',
    iconColor: 'text-brand-warning',
    checks: ['User & Role Management', 'Comprehensive Reporting'],
  },
];

export default function FeaturesSection() {
  return (
    <section id='features' className='bg-background py-20'>
      <div className='mx-auto max-w-7xl px-4 sm:px-6 lg:px-8'>
        <div className='mx-auto mb-16 max-w-3xl text-center'>
          <h2 className='text-heading-text mb-4 text-3xl font-bold'>Tailored for Every Role</h2>
          <p className='text-body-text text-lg'>
            A comprehensive ecosystem connecting all stakeholders in the clinical education journey.
          </p>
        </div>

        <div className='grid gap-8 md:grid-cols-3'>
          {content.map((item, index) => (
            <div
              key={index}
              className='border-border/60 group rounded-2xl border bg-white p-8 shadow-sm transition-shadow hover:shadow-md'
            >
              <div
                className={`mb-6 flex size-14 items-center justify-center rounded-xl ${item.bgColor} transition-transform duration-300 group-hover:scale-110`}
              >
                {item.icon}
              </div>
              <h3 className='text-heading-text mb-3 text-xl font-bold'>{item.title}</h3>
              <p className='text-body-text mb-6 leading-relaxed'>{item.description}</p>
              <ul className='text-body-text space-y-3 text-sm'>
                {item.checks.map((check, idx) => (
                  <li key={idx} className='flex items-center gap-2'>
                    <CheckCircle2 className='text-brand-success text-lg' />
                    {check}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
