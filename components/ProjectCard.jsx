import { motion } from "framer-motion";

export default function ProjectCard({ title, description, role, tools }) {
  return (
    <motion.article
      whileHover={{ y: -6 }}
      transition={{ duration: 0.2 }}
      className="p-4 rounded-xl border dark:border-gray-800 bg-white dark:bg-gray-800 shadow-sm"
    >
      <h3 className="font-semibold text-lg">{title}</h3>
      <p className="text-sm mt-1 text-gray-600 dark:text-gray-300">{description}</p>

      <div className="mt-3 text-xs text-gray-500 space-y-1">
        <div><strong>Role:</strong> {role}</div>
        <div><strong>Tools:</strong> {tools}</div>
      </div>
    </motion.article>
  );
}
