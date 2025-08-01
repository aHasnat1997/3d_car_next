import { motion } from "framer-motion";

const sections = [
  {
    title: "The Full Car",
    desc: "A powerful machine.",
    height: 33, // 33% of scroll range
  },
  {
    title: "Wheels",
    desc: "High-performance tires.",
    height: 33, // 33% of scroll range
  },
  {
    title: "Interior",
    desc: "Luxurious and modern.",
    height: 34, // 34% of scroll range
  },
];

export default function ScrollSections() {
  return (
    <div className="absolute top-0 left-0 w-full text-white pointer-events-none">
      {sections.map((section, i) => (
        <motion.div
          key={i}
          className="flex items-center px-20"
          style={{ height: `${section.height}vh` }}
          initial={{ opacity: 0, y: 100 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ margin: "-100px 0px -100px 0px" }}
        >
          {/* <div className="pointer-events-auto max-w-lg bg-black bg-opacity-50 p-4 rounded-lg">
            <h1 className="text-3xl font-bold">{section.title}</h1>
            <p>{section.desc}</p>
          </div> */}
        </motion.div>
      ))}
    </div>
  );
}
