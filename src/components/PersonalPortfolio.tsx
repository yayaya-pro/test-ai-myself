import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronDown, Code, Zap, Briefcase, Mail, Github, Linkedin, Heart, Music, Users } from 'lucide-react';
import { Button } from './ui/button';

export default function PersonalPortfolio() {
  const [showWelcome, setShowWelcome] = useState(true);
  const [currentSection, setCurrentSection] = useState(0);

  const sections = [
    { id: 'hero', title: '关于我', icon: <Code className="w-6 h-6" /> },
    { id: 'skills', title: '技能专长', icon: <Zap className="w-6 h-6" /> },
    { id: 'projects', title: '项目经历', icon: <Briefcase className="w-6 h-6" /> },
    { id: 'contact', title: '联系方式', icon: <Mail className="w-6 h-6" /> },
  ];

  useEffect(() => {
    const handleScroll = () => {
      if (showWelcome) return;
      
      const scrollY = window.scrollY;
      const sectionHeight = window.innerHeight;
      const newSection = Math.floor(scrollY / sectionHeight);
      setCurrentSection(Math.min(newSection, sections.length - 1));
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, [showWelcome, sections.length]);

  const enterSite = () => {
    setShowWelcome(false);
  };

  const scrollToSection = (index: number) => {
    window.scrollTo({
      top: index * window.innerHeight,
      behavior: 'smooth'
    });
  };

  return (
    <div className="min-h-screen bg-black text-white relative overflow-x-hidden">
      {/* Starry Night Background */}
      <div className="fixed inset-0 z-0">
        <div 
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{
            backgroundImage: `url('https://images.unsplash.com/photo-1696255801100-12041e53f0a6?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzdGFycnklMjBuaWdodCUyMHNreSUyMHNwYWNlfGVufDF8fHx8MTc1NzUxMTAyMHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral')`
          }}
        />
        <div className="absolute inset-0 bg-black/60" />
        <div className="absolute inset-0 bg-gradient-to-br from-purple-900/30 via-blue-900/30 to-teal-900/30" />
      </div>

      <AnimatePresence>
        {showWelcome && (
          <motion.div
            initial={{ opacity: 1 }}
            exit={{ opacity: 0, scale: 0.8 }}
            transition={{ duration: 1 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm"
          >
            <div className="text-center">
              <motion.div
                initial={{ scale: 0.5, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ duration: 1, delay: 0.5 }}
                className="mb-8"
              >
                <h1 className="text-6xl font-bold mb-4 bg-gradient-to-r from-cyan-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">
                  欢迎来到我的世界
                </h1>
                <p className="text-xl text-gray-300 mb-8">
                  探索科技与创意的交汇点
                </p>
              </motion.div>

              <motion.div
                initial={{ y: 50, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.8, delay: 1.2 }}
              >
                <Button
                  onClick={enterSite}
                  className="bg-gradient-to-r from-cyan-500 to-purple-500 hover:from-cyan-600 hover:to-purple-600 text-white px-8 py-3 rounded-full text-lg transition-all duration-300 shadow-lg hover:shadow-cyan-500/25"
                >
                  进入网站
                </Button>
              </motion.div>

              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.5, delay: 2 }}
                className="mt-12"
              >
                <ChevronDown className="w-6 h-6 text-cyan-400 mx-auto animate-bounce" />
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {!showWelcome && (
        <>
          {/* Navigation */}
          <motion.nav
            initial={{ x: -100, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ duration: 0.8 }}
            className="fixed left-8 top-1/2 transform -translate-y-1/2 z-40 space-y-4"
          >
            {sections.map((section, index) => (
              <motion.button
                key={section.id}
                onClick={() => scrollToSection(index)}
                className={`flex items-center space-x-3 p-3 rounded-lg transition-all duration-300 ${
                  currentSection === index
                    ? 'bg-cyan-500/20 text-cyan-400 shadow-lg shadow-cyan-500/25'
                    : 'text-gray-400 hover:text-white hover:bg-white/5'
                }`}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                {section.icon}
                <span className="hidden lg:block">{section.title}</span>
              </motion.button>
            ))}
          </motion.nav>

          {/* Main Content Sections */}
          <div className="relative z-10">
            {/* Hero Section */}
            <motion.section
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1 }}
              className="min-h-screen flex items-center justify-center px-8"
            >
              <div className="max-w-4xl mx-auto text-center">
                <motion.h1
                  initial={{ scale: 0.8, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{ duration: 0.8, delay: 0.2 }}
                  className="text-5xl lg:text-7xl font-bold mb-6"
                >
                  <span className="bg-gradient-to-r from-cyan-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">
                    张三
                  </span>
                </motion.h1>
                
                <motion.p
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8, delay: 0.5 }}
                  className="text-xl lg:text-2xl text-gray-300 mb-8"
                >
                  前端开发工程师
                </motion.p>

                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8, delay: 0.8 }}
                  className="text-lg text-gray-400 leading-relaxed max-w-2xl mx-auto mb-12"
                >
                  <p className="mb-4">
                    热爱探索新技术及技术背后的需求挖掘，成为链接代码及用户的桥梁。
                  </p>
                  <p>
                    致力于将创意转化为优雅的用户体验，用技术点亮生活的每一个角落。
                  </p>
                </motion.div>

                {/* Interactive Animation */}
                <motion.div
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.8, delay: 1.2 }}
                  className="flex justify-center items-center space-x-8"
                >
                  <motion.div
                    whileHover={{ scale: 1.1, rotate: 5 }}
                    className="bg-gradient-to-r from-cyan-500/20 to-blue-500/20 backdrop-blur-lg rounded-lg p-6 border border-cyan-400/30"
                  >
                    <Code className="w-8 h-8 text-cyan-400 mb-2" />
                    <p className="text-sm text-gray-300">代码</p>
                  </motion.div>

                  <motion.div
                    animate={{ scale: [1, 1.2, 1] }}
                    transition={{ duration: 2, repeat: Infinity }}
                    className="w-4 h-4 bg-gradient-to-r from-purple-400 to-pink-400 rounded-full"
                  />

                  <motion.div
                    whileHover={{ scale: 1.1, rotate: -5 }}
                    className="bg-gradient-to-r from-purple-500/20 to-pink-500/20 backdrop-blur-lg rounded-lg p-6 border border-purple-400/30"
                  >
                    <Users className="w-8 h-8 text-purple-400 mb-2" />
                    <p className="text-sm text-gray-300">用户</p>
                  </motion.div>
                </motion.div>
              </div>
            </motion.section>

            {/* Skills Section */}
            <section className="min-h-screen flex items-center justify-center px-8">
              <div className="max-w-6xl mx-auto">
                <motion.h2
                  initial={{ opacity: 0, y: 50 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8 }}
                  className="text-4xl font-bold text-center mb-16 bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent"
                >
                  技能专长
                </motion.h2>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                  {[
                    { 
                      title: '前端开发', 
                      skills: ['React', 'Vue.js', 'TypeScript', 'Tailwind CSS', 'Next.js', 'Vite'], 
                      color: 'from-blue-400 to-cyan-400',
                      icon: <Code className="w-8 h-8" />
                    },
                    { 
                      title: '需求分析', 
                      skills: ['用户调研', '产品设计', '交互设计', '原型制作', '用户体验', '敏捷开发'], 
                      color: 'from-green-400 to-blue-400',
                      icon: <Users className="w-8 h-8" />
                    },
                    { 
                      title: '其他技能', 
                      skills: ['羽毛球', '唱歌', '摄影', '阅读', '旅行', '烹饪'], 
                      color: 'from-purple-400 to-pink-400',
                      icon: <Heart className="w-8 h-8" />
                    },
                  ].map((category, index) => (
                    <motion.div
                      key={category.title}
                      initial={{ opacity: 0, y: 50 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.6, delay: index * 0.2 }}
                      whileHover={{ scale: 1.05, y: -10 }}
                      className="bg-white/5 backdrop-blur-lg rounded-lg p-6 border border-white/10 hover:border-cyan-400/50 transition-all duration-300"
                    >
                      <div className={`w-12 h-12 bg-gradient-to-r ${category.color} rounded-lg flex items-center justify-center mb-4 text-white`}>
                        {category.icon}
                      </div>
                      <h3 className={`text-xl font-semibold mb-4 bg-gradient-to-r ${category.color} bg-clip-text text-transparent`}>
                        {category.title}
                      </h3>
                      <ul className="space-y-2">
                        {category.skills.map((skill) => (
                          <motion.li 
                            key={skill} 
                            className="text-gray-300 flex items-center"
                            whileHover={{ x: 5 }}
                            transition={{ duration: 0.2 }}
                          >
                            <div className="w-2 h-2 bg-cyan-400 rounded-full mr-3" />
                            {skill}
                          </motion.li>
                        ))}
                      </ul>
                    </motion.div>
                  ))}
                </div>
              </div>
            </section>

            {/* Projects Section */}
            <section className="min-h-screen flex items-center justify-center px-8">
              <div className="max-w-6xl mx-auto">
                <motion.h2
                  initial={{ opacity: 0, y: 50 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8 }}
                  className="text-4xl font-bold text-center mb-16 bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent"
                >
                  项目经历
                </motion.h2>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                  {[
                    {
                      title: 'AI 智能助手平台',
                      description: '基于GPT的智能对话系统，支持多模态交互，服务10万+用户',
                      tech: ['React', 'Node.js', 'OpenAI API', 'PostgreSQL'],
                      gradient: 'from-blue-500 to-purple-500'
                    },
                    {
                      title: '区块链交易平台',
                      description: '去中心化金融应用，支持多种加密货币交易，日交易额过千万',
                      tech: ['React', 'Solidity', 'Web3.js', 'IPFS'],
                      gradient: 'from-green-500 to-teal-500'
                    },
                    {
                      title: '物联网监控系统',
                      description: '实时监控工业设备，数据可视化dashboard，预警系统',
                      tech: ['Vue.js', 'Python', 'MQTT', 'InfluxDB'],
                      gradient: 'from-orange-500 to-red-500'
                    },
                    {
                      title: '电商微服务架构',
                      description: '高并发电商平台，微服务架构，支持千万级用户访问',
                      tech: ['React', 'Spring Boot', 'Redis', 'Kubernetes'],
                      gradient: 'from-pink-500 to-purple-500'
                    },
                  ].map((project, index) => (
                    <motion.div
                      key={project.title}
                      initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.8, delay: index * 0.1 }}
                      whileHover={{ y: -10 }}
                      className="bg-white/5 backdrop-blur-lg rounded-lg p-6 border border-white/10 hover:border-cyan-400/50 transition-all duration-300"
                    >
                      <div className={`h-2 w-full bg-gradient-to-r ${project.gradient} rounded-full mb-4`} />
                      <h3 className="text-xl font-semibold mb-3 text-white">{project.title}</h3>
                      <p className="text-gray-300 mb-4 leading-relaxed">{project.description}</p>
                      <div className="flex flex-wrap gap-2">
                        {project.tech.map((tech) => (
                          <span
                            key={tech}
                            className="px-3 py-1 bg-cyan-500/20 text-cyan-300 rounded-full text-sm border border-cyan-500/30"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>
            </section>

            {/* Contact Section */}
            <section className="min-h-screen flex items-center justify-center px-8">
              <div className="max-w-4xl mx-auto text-center">
                <motion.h2
                  initial={{ opacity: 0, y: 50 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8 }}
                  className="text-4xl font-bold mb-16 bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent"
                >
                  联系我
                </motion.h2>

                <motion.p
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8, delay: 0.2 }}
                  className="text-xl text-gray-300 mb-12"
                >
                  让我们一起创造令人惊叹的数字体验！
                </motion.p>

                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8, delay: 0.4 }}
                  className="flex flex-col sm:flex-row gap-6 justify-center items-center"
                >
                  <motion.a
                    href="mailto:contact@example.com"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="flex items-center space-x-3 bg-gradient-to-r from-cyan-500 to-purple-500 hover:from-cyan-600 hover:to-purple-600 text-white px-6 py-3 rounded-full transition-all duration-300 shadow-lg hover:shadow-cyan-500/25"
                  >
                    <Mail className="w-5 h-5" />
                    <span>发送邮件</span>
                  </motion.a>

                  <motion.a
                    href="https://github.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="flex items-center space-x-3 bg-white/10 hover:bg-white/20 text-white px-6 py-3 rounded-full transition-all duration-300 border border-white/20 hover:border-white/40"
                  >
                    <Github className="w-5 h-5" />
                    <span>GitHub</span>
                  </motion.a>

                  <motion.a
                    href="https://linkedin.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="flex items-center space-x-3 bg-white/10 hover:bg-white/20 text-white px-6 py-3 rounded-full transition-all duration-300 border border-white/20 hover:border-white/40"
                  >
                    <Linkedin className="w-5 h-5" />
                    <span>LinkedIn</span>
                  </motion.a>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  transition={{ duration: 0.8, delay: 0.6 }}
                  className="mt-16 text-gray-500 text-sm"
                >
                  © 2025 张三. 用 ❤️ 和 React 制作
                </motion.div>
              </div>
            </section>
          </div>
        </>
      )}
    </div>
  );
}