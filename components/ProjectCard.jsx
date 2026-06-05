import React from "react";

const ProjectCard = ({
  title,
  organization,
  project,
  duration,
  description,
  role,
  tools,
}) => {
  return (
    <div className="rounded-xl border border-gray-200 dark:bg-gray-800 bg-white dark:text-gray-100 p-5 shadow-sm hover:shadow-md transition-all">
      <div className="flex items-start justify-between gap-4">
        <div>
          <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100">
            {title}
          </h3>

          <p className="text-sm font-medium text-blue-600 dark:text-blue-400">
            {organization}
          </p>
        </div>

        <span className="whitespace-nowrap text-sm text-gray-500 dark:text-gray-400">
          {duration}
        </span>
      </div>

      

      <div className="mt-4 space-y-3">
        {project && (
          <div>
            <h4 className="text-sm font-semibold text-gray-700 dark:text-gray-300">Project:</h4>
            <p className="text-sm text-gray-600 dark:text-gray-300 pl-4">
              {project}
            </p>
          </div>
        )}
        <div>
          <h4 className="text-sm font-semibold text-gray-700 dark:text-gray-300">Role:</h4>
          <p className="text-sm text-gray-600 dark:text-gray-300 pl-4">
            {role}
          </p>
        </div>

        <div>
          <h4 className="text-sm font-semibold text-gray-700 dark:text-gray-300">
            Description:
          </h4>
          <p className="text-sm text-gray-600 dark:text-gray-300 leading-relaxed pl-4">
            {description}
          </p>
        </div>

        <div>
          <h4 className="text-sm font-semibold text-gray-700 dark:text-gray-300">
            Technologies / Tools:
          </h4>
          <p className="text-sm text-gray-600 dark:text-gray-300 pl-4">
            {tools}
          </p>
        </div>
      </div>
    </div>
  );
};

export default ProjectCard;