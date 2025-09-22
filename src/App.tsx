import { useState } from 'react';

// SVG Icons as React components
const AddIcon = () => (
  <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
    <path d="M16 6V26M6 16H26" stroke="#6e61f3" strokeWidth="2" strokeLinecap="round"/>
  </svg>
);

const TrashIcon = () => (
  <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
    <path d="M12 8V6C12 5.46957 12.2107 4.96086 12.5858 4.58579C12.9609 4.21071 13.4696 4 14 4H18C18.5304 4 19.0391 4.21071 19.4142 4.58579C19.7893 4.96086 20 5.46957 20 6V8M22 8V24C22 24.5304 21.7893 25.0391 21.4142 25.4142C21.0391 25.7893 20.5304 26 20 26H12C11.4696 26 10.9609 25.7893 10.5858 25.4142C10.2107 25.0391 10 24.5304 10 24V8M14 12V20M18 12V20" stroke="#6e61f3" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);

const CheckboxIcon = () => (
  <svg width="30" height="30" viewBox="0 0 30 30" fill="none">
    <circle cx="15" cy="15" r="14" stroke="#E5E7EB" strokeWidth="2"/>
  </svg>
);

const EditIcon = () => (
  <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
    <path d="M12 20L20 12M12 20L8 24L12 20ZM20 12L24 8L20 12ZM20 12L12 20" stroke="#6e61f3" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);

const CharacterIcon = () => (
  <svg width="76" height="76" viewBox="0 0 76 76" fill="none">
    <circle cx="38" cy="38" r="38" fill="#E6E5E8"/>
    <circle cx="28" cy="32" r="4" fill="#9CA3AF"/>
    <circle cx="48" cy="32" r="4" fill="#9CA3AF"/>
    <circle cx="38" cy="48" r="2" fill="#9CA3AF"/>
  </svg>
);

interface Task {
  id: string;
  title: string;
  time: string;
  tags: string[];
  category: 'blue' | 'cyan' | 'purple' | 'light-blue';
}

function Component1() {
  return (
    <div className="box-border content-stretch flex gap-[10px] items-center justify-center px-[17px] py-[6px] relative rounded-[20px] size-full">
      <div className="flex flex-col font-manrope font-semibold justify-center leading-[0] relative shrink-0 text-[18px] text-center text-nowrap text-white">
        <p className="leading-[1.4] whitespace-pre">Daily</p>
      </div>
    </div>
  );
}

function TodoCard({ task }: { task: Task }) {
  const getCategoryColor = (category: string) => {
    switch (category) {
      case 'blue': return 'bg-task-blue';
      case 'cyan': return 'bg-task-cyan';
      case 'purple': return 'bg-task-purple';
      case 'light-blue': return 'bg-task-light-blue';
      default: return 'bg-task-blue';
    }
  };

  return (
    <div className="content-stretch flex flex-col gap-[10px] h-[99px] items-start relative shrink-0 w-[664px]">
      <div className="absolute h-[99px] left-0 top-0 w-[664px]">
        <div className="absolute bg-brand-gray h-[99px] left-0 rounded-[20px] top-0 w-[664px]" />
      </div>
      <div className="content-stretch flex gap-[14px] items-center relative shrink-0 w-full">
        <div className={`h-[99px] rounded-bl-[20px] rounded-tl-[20px] shrink-0 w-[20px] ${getCategoryColor(task.category)}`} />
        <div className="content-stretch flex items-center justify-between relative shrink-0 w-[604px]">
          <div className="content-stretch flex gap-[25px] items-center relative shrink-0 w-[404px]">
            <div className="relative shrink-0 size-[30px]">
              <CheckboxIcon />
            </div>
            <div className="content-stretch flex flex-col gap-[9px] items-start relative shrink-0 w-[190px]">
              <div className="flex flex-col font-manrope font-semibold justify-center leading-[0] relative shrink-0 text-[22px] text-black text-nowrap">
                <p className="leading-[1.4] whitespace-pre">{task.title}</p>
              </div>
              <div className="content-stretch flex gap-[13px] items-center relative shrink-0 w-full">
                <div className="flex flex-col font-manrope font-medium justify-center leading-[0] relative shrink-0 text-[#676767] text-[16px] text-nowrap">
                  <p className="leading-[1.4] whitespace-pre">{task.time}</p>
                </div>
                {task.tags.map((tag, index) => (
                  <div key={index} className="box-border content-stretch flex gap-[10px] h-[20px] items-center justify-center px-[9px] py-[2px] relative rounded-[100px] shrink-0">
                    <div aria-hidden="true" className="absolute border border-brand-primary border-solid inset-0 pointer-events-none rounded-[100px]" />
                    <div className="font-manrope font-medium leading-[0] relative shrink-0 text-brand-primary text-[12px] text-center text-nowrap">
                      <p className="leading-[1.3] whitespace-pre">{tag}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
          <div className="relative shrink-0 size-[32px]">
            <EditIcon />
          </div>
        </div>
      </div>
    </div>
  );
}

export default function App() {
  const [, setView] = useState<'daily' | 'weekly' | 'monthly'>('daily');

  // Sample data based on the Figma design
  const todayTasks: Task[] = [
    {
      id: '1',
      title: 'Yoga practice',
      time: '09:00~10:30',
      tags: ['Meditation', 'Workout'],
      category: 'blue'
    },
    {
      id: '2',
      title: 'Cognition Psychology Class',
      time: '13:00~14:30',
      tags: ['Classs'],
      category: 'cyan'
    },
    {
      id: '3',
      title: 'Meeting with NAVER',
      time: '11:00~11:30',
      tags: ['Meeting', 'NAVER'],
      category: 'blue'
    },
    {
      id: '4',
      title: 'Dinner',
      time: '17:00~18:30',
      tags: ['Appointment'],
      category: 'cyan'
    }
  ];

  const tomorrowTasks: Task[] = [
    {
      id: '5',
      title: 'Design workshop',
      time: '09:00~12:30',
      tags: ['Workshop', 'Design'],
      category: 'blue'
    },
    {
      id: '6',
      title: 'Convergence Design Class',
      time: '13:30~15:30',
      tags: ['Class'],
      category: 'purple'
    },
    {
      id: '7',
      title: 'Write report',
      time: '13:00~13:30',
      tags: ['Class'],
      category: 'light-blue'
    },
    {
      id: '8',
      title: 'Meeting with Prf.Lee',
      time: '16:00~16:30',
      tags: ['Meditation', 'Meditation'],
      category: 'purple'
    },
    {
      id: '9',
      title: 'Yoga practice',
      time: '09:00~10:30',
      tags: ['Meditation', 'Meditation'],
      category: 'light-blue'
    },
    {
      id: '10',
      title: 'Design modification',
      time: '09:00~10:30',
      tags: ['Meditation', 'Meditation'],
      category: 'purple'
    }
  ];

  return (
    <div className="bg-white relative size-full min-h-screen">
      {/* Header */}
      <div className="absolute bg-brand-gray box-border content-stretch flex flex-col gap-[10px] items-start left-0 overflow-clip px-[75px] py-[11px] top-0 w-full">
        <div className="content-stretch flex items-center justify-between relative shrink-0 w-full max-w-[1362px] mx-auto">
          <div className="h-[62px] relative shrink-0 w-[189px]">
            <div className="absolute font-funnel leading-[0] left-0 not-italic text-brand-primary text-[44px] text-nowrap top-0">
              <p className="leading-[1.4] whitespace-pre">DOTODO</p>
            </div>
          </div>
          <div className="content-stretch flex gap-[14px] items-start overflow-clip relative shrink-0">
            <div className="bg-brand-gray box-border content-stretch flex gap-[10px] items-center px-[20px] py-[10px] relative rounded-[6px] shrink-0">
              <div aria-hidden="true" className="absolute border border-brand-primary border-solid inset-0 pointer-events-none rounded-[6px]" />
              <div className="font-inter font-medium leading-[0] not-italic relative shrink-0 text-brand-primary text-[14px] text-center text-nowrap">
                <p className="leading-[20px] whitespace-pre">Calendar</p>
              </div>
            </div>
            <div className="bg-brand-primary box-border content-stretch flex gap-[10px] items-center px-[20px] py-[10px] relative rounded-[6px] shrink-0">
              <div className="font-inter font-medium leading-[0] not-italic relative shrink-0 text-[14px] text-center text-nowrap text-white">
                <p className="leading-[20px] whitespace-pre">To do list</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Achievement Card */}
      <div className="absolute h-[104px] left-[75px] top-[100px] w-full max-w-[1362px] mx-auto">
        <div className="absolute bg-brand-light h-[104px] left-0 rounded-[20px] top-0 w-full">
          <div aria-hidden="true" className="absolute border border-brand-light border-solid inset-0 pointer-events-none rounded-[20px]" />
        </div>
        <div className="absolute content-stretch flex gap-[50px] items-center left-[111px] top-[23px]">
          <div className="bg-[#e6e5e8] content-stretch flex flex-col gap-[10px] h-[17px] items-start relative rounded-[100px] shrink-0 w-[1052px]">
            <div className="bg-brand-primary h-[17px] rounded-[100px] shrink-0 w-[327px]" />
          </div>
          <div className="h-[62px] relative shrink-0 w-[91px]">
            <div className="absolute font-funnel leading-[0] left-0 not-italic text-brand-primary text-[44px] text-nowrap top-0">
              <p className="leading-[1.4] whitespace-pre">23%</p>
            </div>
          </div>
        </div>
        <div className="absolute left-[20px] size-[76px] top-[14px]">
          <CharacterIcon />
        </div>
        <div className="absolute flex flex-col font-manrope font-extrabold justify-center leading-[0] left-[200.5px] text-[18px] text-center text-neutral-700 text-nowrap top-[26.5px] translate-x-[-50%] translate-y-[-50%]">
          <p className="leading-[1.4] whitespace-pre">Hkyo's Achievement</p>
        </div>
      </div>

      {/* Action Buttons */}
      <div className="absolute content-stretch flex gap-[4px] items-center right-[75px] top-[261px]">
        <div className="relative shrink-0 size-[32px] cursor-pointer">
          <AddIcon />
        </div>
        <div className="relative shrink-0 size-[32px] cursor-pointer">
          <TrashIcon />
        </div>
      </div>

      {/* View Tabs */}
      <div className="absolute content-stretch flex gap-[12px] items-start left-[75px] top-[234px]">
        <div className="bg-brand-primary box-border content-stretch flex gap-[10px] h-[36px] items-center justify-center px-[17px] py-[6px] relative rounded-[20px] shrink-0">
          <Component1 />
        </div>
        <div 
          className="box-border content-stretch flex gap-[10px] h-[36px] items-center justify-center px-[17px] py-[6px] relative rounded-[20px] shrink-0 cursor-pointer"
          onClick={() => setView('weekly')}
        >
          <div aria-hidden="true" className="absolute border-2 border-brand-primary border-solid inset-0 pointer-events-none rounded-[20px]" />
          <div className="flex flex-col font-manrope font-semibold justify-center leading-[0] relative shrink-0 text-brand-primary text-[18px] text-center text-nowrap">
            <p className="leading-[1.4] whitespace-pre">Weekly</p>
          </div>
        </div>
        <div 
          className="box-border content-stretch flex gap-[10px] h-[36px] items-center justify-center px-[17px] py-[6px] relative rounded-[20px] shrink-0 cursor-pointer"
          onClick={() => setView('monthly')}
        >
          <div aria-hidden="true" className="absolute border-2 border-brand-primary border-solid inset-0 pointer-events-none rounded-[20px]" />
          <div className="flex flex-col font-manrope font-semibold justify-center leading-[0] relative shrink-0 text-brand-primary text-[18px] text-center text-nowrap">
            <p className="leading-[1.4] whitespace-pre">Monthly</p>
          </div>
        </div>
      </div>

      {/* Today Section */}
      <div className="absolute flex flex-col font-manrope font-semibold justify-center leading-[0] left-[112px] text-[26px] text-black text-center text-nowrap top-[301px] translate-x-[-50%] translate-y-[-50%]">
        <p className="leading-[1.4] whitespace-pre">Today</p>
      </div>

      <div className="absolute content-stretch flex flex-col gap-[33px] items-start left-[75px] top-[336px] w-full max-w-[1362px] mx-auto">
        <div className="content-stretch flex items-center justify-between relative shrink-0 w-full">
          <TodoCard task={todayTasks[0]} />
          <TodoCard task={todayTasks[1]} />
        </div>
        <div className="content-stretch flex items-center justify-between relative shrink-0 w-full">
          <TodoCard task={todayTasks[2]} />
          <TodoCard task={todayTasks[3]} />
        </div>
      </div>

      {/* Tomorrow Section */}
      <div className="absolute flex flex-col font-manrope font-semibold justify-center leading-[0] left-[137px] text-[26px] text-black text-center text-nowrap top-[613px] translate-x-[-50%] translate-y-[-50%]">
        <p className="leading-[1.4] whitespace-pre">Tomorrow</p>
      </div>

      <div className="absolute content-stretch flex flex-col gap-[33px] items-start left-[75px] top-[648px] w-full max-w-[1362px] mx-auto">
        <div className="content-stretch flex items-center justify-between relative shrink-0 w-full">
          <TodoCard task={tomorrowTasks[0]} />
          <TodoCard task={tomorrowTasks[1]} />
        </div>
        <div className="content-stretch flex items-center justify-between relative shrink-0 w-full">
          <TodoCard task={tomorrowTasks[2]} />
          <TodoCard task={tomorrowTasks[3]} />
        </div>
        <div className="content-stretch flex items-center justify-between relative shrink-0 w-full">
          <TodoCard task={tomorrowTasks[4]} />
          <TodoCard task={tomorrowTasks[5]} />
        </div>
      </div>
    </div>
  );
}
