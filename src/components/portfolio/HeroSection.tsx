import React from 'react';
import { motion } from 'motion/react';
import { Code, Users, ArrowRight, Download, MapPin, Calendar } from 'lucide-react';
import { Button } from '../ui/button';
import { Card } from '../ui/card';
import { Badge } from '../ui/badge';

export default function HeroSection() {
  return (
    <section className="min-h-screen flex items-center justify-center px-8 py-20 bg-background">
      <div className="max-w-4xl mx-auto text-center space-y-8">
        {/* Main Content */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="space-y-6"
        >
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="flex items-center justify-center space-x-2 mb-6"
          >
            <Badge variant="secondary" className="text-sm font-medium">
              <MapPin className="w-3 h-3 mr-1" />
              中国 • 北京
            </Badge>
            <Badge variant="outline" className="text-sm">
              <Calendar className="w-3 h-3 mr-1" />
              可立即开始
            </Badge>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="text-5xl lg:text-7xl font-bold leading-tight mb-6"
          >
            <span className="bg-gradient-to-r from-primary via-primary/80 to-primary bg-clip-text text-transparent">
              张三
            </span>
          </motion.h1>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="space-y-4 mb-8"
          >
            <h2 className="text-2xl lg:text-3xl font-semibold text-foreground">
              前端开发工程师
            </h2>
            <p className="text-lg text-muted-foreground">
              React • Vue.js • TypeScript • 用户体验设计
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.5 }}
            className="space-y-4 mb-12"
          >
            <p className="text-lg leading-relaxed text-muted-foreground max-w-2xl mx-auto">
              热爱探索新技术及技术背后的需求挖掘，成为链接代码及用户的桥梁。
            </p>
            <p className="text-lg leading-relaxed text-muted-foreground max-w-2xl mx-auto">
              致力于将创意转化为优雅的用户体验，用技术点亮生活的每一个角落。
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.6 }}
            className="flex flex-wrap justify-center gap-4 mb-12"
          >
            <Button size="lg" className="group">
              联系我
              <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
            </Button>
            <Button size="lg" variant="outline" className="group">
              <Download className="w-4 h-4 mr-2" />
              下载简历
            </Button>
          </motion.div>
        </motion.div>

        {/* Interactive Animation */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="flex justify-center items-center space-x-12"
        >
          <motion.div
            whileHover={{ scale: 1.05, rotate: 2 }}
            className="bg-card border border-border rounded-2xl p-8 shadow-sm"
          >
            <Code className="w-12 h-12 text-primary mb-4 mx-auto" />
            <p className="text-sm font-medium text-center">代码世界</p>
          </motion.div>

          <motion.div
            animate={{ 
              scale: [1, 1.1, 1],
              rotate: [0, 180, 360]
            }}
            transition={{ 
              duration: 4, 
              repeat: Infinity, 
              ease: "easeInOut" 
            }}
            className="w-6 h-6 rounded-full bg-gradient-to-r from-primary to-secondary flex items-center justify-center"
          >
            <div className="w-2 h-2 bg-primary-foreground rounded-full" />
          </motion.div>

          <motion.div
            whileHover={{ scale: 1.05, rotate: -2 }}
            className="bg-card border border-border rounded-2xl p-8 shadow-sm"
          >
            <Users className="w-12 h-12 text-primary mb-4 mx-auto" />
            <p className="text-sm font-medium text-center">用户体验</p>
          </motion.div>
        </motion.div>

        {/* Stats Cards */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1 }}
          className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-2xl mx-auto"
        >
          <Card className="p-6 text-center bg-card border-border">
            <div className="text-3xl font-bold text-primary mb-2">5+</div>
            <div className="text-sm text-muted-foreground">年经验</div>
          </Card>
          
          <Card className="p-6 text-center bg-card border-border">
            <div className="text-3xl font-bold text-primary mb-2">50+</div>
            <div className="text-sm text-muted-foreground">项目完成</div>
          </Card>
          
          <Card className="p-6 text-center bg-card border-border">
            <div className="text-3xl font-bold text-primary mb-2">100K+</div>
            <div className="text-sm text-muted-foreground">代码行数</div>
          </Card>
          
          <Card className="p-6 text-center bg-card border-border">
            <div className="text-3xl font-bold text-primary mb-2">∞</div>
            <div className="text-sm text-muted-foreground">学习热情</div>
          </Card>
        </motion.div>
      </div>
    </section>
  );
}