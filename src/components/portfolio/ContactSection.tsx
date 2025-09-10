import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Mail, Phone, MapPin, Github, Linkedin, Twitter, Send, MessageCircle, Calendar, Download } from 'lucide-react';
import { Card } from '../ui/card';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Textarea } from '../ui/textarea';
import { Badge } from '../ui/badge';
import { Label } from '../ui/label';

export default function ContactSection() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // 这里可以添加表单提交逻辑
    console.log('Form submitted:', formData);
  };

  const contactInfo = [
    {
      icon: <Mail className="w-5 h-5" />,
      title: '邮箱',
      value: 'zhangsan@example.com',
      link: 'mailto:zhangsan@example.com',
      description: '工作咨询与合作'
    },
    {
      icon: <Phone className="w-5 h-5" />,
      title: '电话',
      value: '+86 138 0000 0000',
      link: 'tel:+8613800000000',
      description: '紧急事务联系'
    },
    {
      icon: <MapPin className="w-5 h-5" />,
      title: '位置',
      value: '北京市朝阳区',
      link: null,
      description: '可远程工作'
    },
    {
      icon: <Calendar className="w-5 h-5" />,
      title: '状态',
      value: '可立即开始',
      link: null,
      description: '随时欢迎新机会'
    }
  ];

  const socialLinks = [
    {
      name: 'GitHub',
      icon: <Github className="w-5 h-5" />,
      url: 'https://github.com',
      color: 'hover:text-gray-900 dark:hover:text-gray-100'
    },
    {
      name: 'LinkedIn',
      icon: <Linkedin className="w-5 h-5" />,
      url: 'https://linkedin.com',
      color: 'hover:text-blue-600'
    },
    {
      name: 'Twitter',
      icon: <Twitter className="w-5 h-5" />,
      url: 'https://twitter.com',
      color: 'hover:text-blue-400'
    },
    {
      name: 'Email',
      icon: <Mail className="w-5 h-5" />,
      url: 'mailto:zhangsan@example.com',
      color: 'hover:text-red-500'
    }
  ];

  const quickActions = [
    {
      title: '下载简历',
      description: 'PDF格式完整简历',
      icon: <Download className="w-5 h-5" />,
      action: () => console.log('Download resume'),
      variant: 'default' as const
    },
    {
      title: '安排会议',
      description: '在线视频通话',
      icon: <Calendar className="w-5 h-5" />,
      action: () => console.log('Schedule meeting'),
      variant: 'outline' as const
    },
    {
      title: '发送消息',
      description: '即时聊天沟通',
      icon: <MessageCircle className="w-5 h-5" />,
      action: () => console.log('Send message'),
      variant: 'outline' as const
    }
  ];

  return (
    <section className="min-h-screen py-20 px-8 bg-gradient-to-br from-secondary/30 via-background to-accent/20">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <Badge variant="outline" className="mb-4">
            <MessageCircle className="w-4 h-4 mr-2" />
            联系方式
          </Badge>
          <h2 className="text-4xl lg:text-5xl font-bold mb-6">
            让我们开始合作
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            无论是项目合作、技术交流，还是职业机会，我都期待与您的沟通。
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-16">
          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="space-y-6"
          >
            <div>
              <h3 className="text-2xl font-semibold mb-6">联系信息</h3>
              <div className="space-y-4">
                {contactInfo.map((info, index) => (
                  <motion.div
                    key={info.title}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.4, delay: index * 0.1 }}
                    viewport={{ once: true }}
                  >
                    <Card className="p-4 hover:shadow-md transition-shadow">
                      <div className="flex items-start space-x-3">
                        <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center text-primary">
                          {info.icon}
                        </div>
                        <div className="flex-1">
                          <h4 className="font-medium">{info.title}</h4>
                          {info.link ? (
                            <a
                              href={info.link}
                              className="text-primary hover:underline"
                            >
                              {info.value}
                            </a>
                          ) : (
                            <p className="text-foreground">{info.value}</p>
                          )}
                          <p className="text-sm text-muted-foreground">
                            {info.description}
                          </p>
                        </div>
                      </div>
                    </Card>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* Social Links */}
            <div>
              <h4 className="font-semibold mb-4">社交媒体</h4>
              <div className="flex space-x-4">
                {socialLinks.map((social, index) => (
                  <motion.a
                    key={social.name}
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.95 }}
                    className={`w-10 h-10 rounded-lg bg-secondary/50 flex items-center justify-center text-muted-foreground transition-colors ${social.color}`}
                  >
                    {social.icon}
                  </motion.a>
                ))}
              </div>
            </div>

            {/* Quick Actions */}
            <div>
              <h4 className="font-semibold mb-4">快速操作</h4>
              <div className="space-y-3">
                {quickActions.map((action, index) => (
                  <Button
                    key={action.title}
                    variant={action.variant}
                    className="w-full justify-start"
                    onClick={action.action}
                  >
                    {action.icon}
                    <div className="ml-3 text-left">
                      <div className="font-medium">{action.title}</div>
                      <div className="text-xs text-muted-foreground">
                        {action.description}
                      </div>
                    </div>
                  </Button>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: true }}
            className="lg:col-span-2"
          >
            <Card className="p-8 bg-gradient-to-br from-card via-card to-secondary/10">
              <h3 className="text-2xl font-semibold mb-6">发送消息</h3>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <Label htmlFor="name">姓名</Label>
                    <Input
                      id="name"
                      placeholder="您的姓名"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      required
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="email">邮箱</Label>
                    <Input
                      id="email"
                      type="email"
                      placeholder="您的邮箱地址"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      required
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="subject">主题</Label>
                  <Input
                    id="subject"
                    placeholder="邮件主题"
                    value={formData.subject}
                    onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                    required
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="message">消息内容</Label>
                  <Textarea
                    id="message"
                    placeholder="请详细描述您的需求或想法..."
                    className="min-h-[120px]"
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    required
                  />
                </div>

                <Button type="submit" size="lg" className="w-full group">
                  发送消息
                  <Send className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
                </Button>
              </form>

              <div className="mt-8 p-6 bg-secondary/30 rounded-lg">
                <p className="text-sm text-muted-foreground text-center">
                  <strong>响应时间：</strong>通常在24小时内回复 • 
                  <strong>工作时间：</strong>周一至周五 9:00-18:00 • 
                  <strong>紧急事务：</strong>请直接致电
                </p>
              </div>
            </Card>
          </motion.div>
        </div>

        {/* Footer */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center py-8 border-t border-border"
        >
          <p className="text-muted-foreground">
            © 2025 张三. 所有权利保留. 
            <span className="mx-2">•</span>
            用 ❤️ 和 React 制作
            <span className="mx-2">•</span>
            <a href="#" className="hover:text-primary transition-colors">
              隐私政策
            </a>
          </p>
        </motion.div>
      </div>
    </section>
  );
}