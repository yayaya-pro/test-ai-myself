import React from 'react';
import { motion } from 'motion/react';
import { Code, Users, Heart, Zap, Palette, Database } from 'lucide-react';
import { Card } from '../ui/card';
import { Badge } from '../ui/badge';
import { Progress } from '../ui/progress';

export default function SkillsSection() {
  const skillCategories = [
    {
      title: '前端开发',
      icon: <Code className="w-6 h-6" />,
      color: 'from-blue-500 to-cyan-500',
      skills: [
        { name: 'React', level: 95, description: '组件化开发专家' },
        { name: 'Vue.js', level: 90, description: '响应式框架精通' },
        { name: 'TypeScript', level: 88, description: '类型安全开发' },
        { name: 'Tailwind CSS', level: 92, description: '快速样式构建' },
        { name: 'Next.js', level: 85, description: '全栈框架应用' },
        { name: 'Vite', level: 80, description: '现代构建工具' }
      ]
    },
    {
      title: '需求分析',
      icon: <Users className="w-6 h-6" />,
      color: 'from-green-500 to-emerald-500',
      skills: [
        { name: '用户调研', level: 85, description: '深度用户洞察' },
        { name: '产品设计', level: 80, description: '用户体验优化' },
        { name: '交互设计', level: 82, description: '界面交互规划' },
        { name: '原型制作', level: 88, description: '快速原型验证' },
        { name: '用户体验', level: 90, description: 'UX设计思维' },
        { name: '敏捷开发', level: 85, description: '高效团队协作' }
      ]
    },
    {
      title: '其他技能',
      icon: <Heart className="w-6 h-6" />,
      color: 'from-purple-500 to-pink-500',
      skills: [
        { name: '羽毛球', level: 75, description: '运动健身爱好' },
        { name: '唱歌', level: 70, description: '音乐艺术修养' },
        { name: '摄影', level: 65, description: '视觉美学培养' },
        { name: '阅读', level: 85, description: '持续学习习惯' },
        { name: '旅行', level: 80, description: '开阔视野体验' },
        { name: '烹饪', level: 60, description: '生活品质追求' }
      ]
    }
  ];

  const techStack = [
    { name: 'React', category: 'Frontend', color: 'bg-blue-500' },
    { name: 'Vue.js', category: 'Frontend', color: 'bg-green-500' },
    { name: 'TypeScript', category: 'Language', color: 'bg-blue-600' },
    { name: 'Node.js', category: 'Backend', color: 'bg-green-600' },
    { name: 'PostgreSQL', category: 'Database', color: 'bg-blue-700' },
    { name: 'Docker', category: 'DevOps', color: 'bg-cyan-500' },
    { name: 'AWS', category: 'Cloud', color: 'bg-orange-500' },
    { name: 'Figma', category: 'Design', color: 'bg-purple-500' },
  ];

  return (
    <section className="min-h-screen py-20 px-8 bg-gradient-to-br from-secondary/20 via-background to-accent/30">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <Badge variant="outline" className="mb-4">
            <Zap className="w-4 h-4 mr-2" />
            技能专长
          </Badge>
          <h2 className="text-4xl lg:text-5xl font-bold mb-6">
            我的技术栈
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            持续学习，不断进步。专注于前端开发的同时，也关注用户体验和个人成长。
          </p>
        </motion.div>

        {/* Skills Categories */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-16">
          {skillCategories.map((category, categoryIndex) => (
            <motion.div
              key={category.title}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: categoryIndex * 0.2 }}
              viewport={{ once: true }}
            >
              <Card className="p-6 h-full bg-gradient-to-br from-card via-card to-secondary/10 border-border/50">
                <div className="flex items-center space-x-3 mb-6">
                  <div className={`w-12 h-12 rounded-xl bg-gradient-to-r ${category.color} flex items-center justify-center text-white`}>
                    {category.icon}
                  </div>
                  <h3 className="text-xl font-semibold">{category.title}</h3>
                </div>

                <div className="space-y-4">
                  {category.skills.map((skill, skillIndex) => (
                    <motion.div
                      key={skill.name}
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.4, delay: (categoryIndex * 0.1) + (skillIndex * 0.05) }}
                      viewport={{ once: true }}
                      className="space-y-2"
                    >
                      <div className="flex justify-between items-center">
                        <span className="font-medium">{skill.name}</span>
                        <span className="text-sm text-muted-foreground">{skill.level}%</span>
                      </div>
                      <Progress value={skill.level} className="h-2" />
                      <p className="text-xs text-muted-foreground">{skill.description}</p>
                    </motion.div>
                  ))}
                </div>
              </Card>
            </motion.div>
          ))}
        </div>

        {/* Tech Stack Tags */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <h3 className="text-2xl font-semibold mb-8">技术栈概览</h3>
          <div className="flex flex-wrap justify-center gap-3">
            {techStack.map((tech, index) => (
              <motion.div
                key={tech.name}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.4, delay: index * 0.05 }}
                whileHover={{ scale: 1.05, y: -2 }}
                viewport={{ once: true }}
              >
                <Badge variant="secondary" className="px-4 py-2 text-sm font-medium">
                  <div className={`w-2 h-2 rounded-full ${tech.color} mr-2`} />
                  {tech.name}
                  <span className="ml-2 text-xs text-muted-foreground">
                    {tech.category}
                  </span>
                </Badge>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}