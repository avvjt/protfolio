import { ProjectModal } from './types';

interface ProjectProps {
  index: number;
  title: string;
  url: string;
  role: string;
  setModal: (modal: ProjectModal) => void;
  isMobile: boolean;
  isActive: boolean;
}

export default function ProjectItem({
  index,
  title,
  url,
  role,
  setModal,
  isMobile,
  isActive,
}: ProjectProps) {
  return (
    <a
      href={url}
      target="_blank"
      rel="noreferrer"
      onMouseEnter={() => {
        if (!isMobile) {
          setModal({ active: true, index });
        }
      }}
      onMouseLeave={() => {
        if (!isMobile) {
          setModal({ active: false, index });
        }
      }}
      className="group relative flex w-full items-center justify-between border-b px-4 py-10 pl-7 transition-colors duration-300 sm:px-10 sm:py-16"
    >
      {/* Active mobile indicator */}
      {isMobile && (
        <span
          className={`absolute left-0 top-1/2 h-10 w-[3px] -translate-y-1/2 rounded-full bg-primary-500 transition-all duration-500 ${isActive ? 'scale-y-100 opacity-100' : 'scale-y-0 opacity-0'
            }`}
        />
      )}

      <h2
        className={`text-2xl transition-all duration-500 ease-out sm:text-6xl ${isMobile && isActive
            ? '-translate-x-2 scale-110'
            : 'group-hover:-translate-x-3 group-hover:scale-110'
          }`}
      >
        {title}
      </h2>

      <p
        className={`text-sm font-light transition-all duration-500 ease-out sm:text-lg ${isMobile && isActive
            ? 'translate-x-2 scale-110'
            : 'group-hover:translate-x-3 group-hover:scale-110'
          }`}
      >
        {role}
      </p>
    </a>
  );
}