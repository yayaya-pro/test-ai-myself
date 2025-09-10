import React, { useState } from 'react';
import { motion } from 'motion/react';
import { ExternalLink, Github, Calendar, Users, Star, TrendingUp } from 'lucide-react';
import { Card } from '../ui/card';
import { Badge } from '../ui/badge';
import { Button } from '../ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../ui/tabs';

export default function ProjectsSection() {
  const [selectedProject, setSelectedProject] = useState(0);

  const projects = [
    {
      id: 1,
      title: 'AI 智能助手平台',
      category: 'Web Application',
      description: '基于GPT的智能对话系统，支持多模态交互，为企业和个人用户提供智能化服务解决方案。',
      longDescription: '这是一个全栈的AI智能助手平台，集成了最新的GPT技术，支持文本、语音、图像等多模态交互。平台采用微服务架构，支持高并发访问，已为超过10万用户提供服务。',
      image: 'https://images.unsplash.com/photo-1677442136019-21780ecad995?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=800',
      tech: ['React', 'Node.js', 'OpenAI API', 'PostgreSQL', 'Redis', 'Docker'],
      metrics: {
        users: '10万+',
        uptime: '99.9%',
        satisfaction: '4.8/5'
      },
      date: '2024年1月 - 至今',
      status: '已上线',
      links: {
        live: 'https://example.com',
        github: 'https://github.com'
      }
    },
    {
      id: 2,
      title: '区块链交易平台',
      category: 'Blockchain',
      description: '去中心化金融应用，支持多种加密货币交易，提供安全、透明的数字资产管理服务。',
      longDescription: '这是一个基于以太坊的去中心化交易平台，支持ERC-20代币交易，具备流动性挖矿、质押奖励等DeFi功能。平台日交易额超过千万，为用户提供安全可靠的数字资产交易服务。',
      image: 'https://images.unsplash.com/photo-1639762681485-074b7f938ba0?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=800',
      tech: ['React', 'Solidity', 'Web3.js', 'IPFS', 'Ethereum', 'MetaMask'],
      metrics: {
        volume: '1000万+',
        transactions: '50万+',
        security: 'AAA级'
      },
      date: '2023年8月 - 2024年2月',
      status: '已完成',
      links: {
        live: 'https://example.com',
        github: 'https://github.com'
      }
    },
    {
      id: 3,
      title: '物联网监控系统',
      category: 'IoT Dashboard',
      description: '实时监控工业设备状态，提供数据可视化dashboard和智能预警系统。',
      longDescription: '为制造业客户开发的物联网监控解决方案，实时采集设备数据，通过AI算法进行异常检测和预测性维护。系统支持多种通信协议，提供丰富的数据可视化和报告功能。',
      image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=800',
      tech: ['Vue.js', 'Python', 'MQTT', 'InfluxDB', 'Grafana', 'Docker'],
      metrics: {
        devices: '5000+',
        alerts: '1万+',
        efficiency: '+25%'
      },
      date: '2023年3月 - 2023年10月',
      status: '已交付',
      links: {
        live: 'https://example.com',
        github: 'https://github.com'
      }
    },
    {
      id: 4,
      title: '电商微服务平台',
      category: 'E-commerce',
      description: '高并发电商平台，采用微服务架构，支持千万级用户同时访问。',
      longDescription: '企业级电商解决方案，采用微服务架构设计，包含用户服务、商品服务、订单服务、支付服务等多个模块。系统支持高并发访问，具备完善的监控和自动扩缩容能力。',
      image: 'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=800',
      tech: ['React', 'Spring Boot', 'Redis', 'Kubernetes', 'MySQL', 'RabbitMQ'],
      metrics: {
        users: '1000万+',
        orders: '100万+/日',
        availability: '99.99%'
      },
      date: '2022年10月 - 2023年6月',
      status: '已上线',
      links: {
        live: 'https://example.com',
        github: 'https://github.com'
      }
    }
  ];

  const categories = ['全部', 'Web Application', 'Blockchain', 'IoT Dashboard', 'E-commerce'];
  const [activeCategory, setActiveCategory] = useState('全部');

  const filteredProjects = activeCategory === '全部' 
    ? projects 
    : projects.filter(project => project.category === activeCategory);

  return (
    <section className="min-h-screen py-20 px-8 bg-gradient-to-br from-accent/20 via-background to-secondary/30">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <Badge variant="outline" className="mb-4">
            <TrendingUp className="w-4 h-4 mr-2" />
            项目经历
          </Badge>
          <h2 className="text-4xl lg:text-5xl font-bold mb-6">
            精选作品集
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            从概念到实现，每个项目都是技术与创意的完美结合。
          </p>
        </motion.div>

        {/* Category Filter */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="flex flex-wrap justify-center gap-2 mb-12"
        >
          {categories.map((category) => (
            <Button
              key={category}
              variant={activeCategory === category ? "default" : "outline"}
              size="sm"
              onClick={() => setActiveCategory(category)}
              className="rounded-full"
            >
              {category}
            </Button>
          ))}
        </motion.div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-16">
          {filteredProjects.map((project, index) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
              whileHover={{ y: -10 }}
              onClick={() => setSelectedProject(index)}
              className="cursor-pointer"
            >
              <Card className="overflow-hidden bg-gradient-to-br from-card via-card to-secondary/10 border-border/50 hover:border-primary/30 transition-all duration-300">
                <div className="aspect-video bg-gradient-to-r from-primary/10 to-secondary/10 relative overflow-hidden">
                  <img 
                    src={project.image} 
                    alt={project.title}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                  <div className="absolute bottom-4 left-4 right-4">
                    <Badge variant="secondary" className="mb-2">
                      {project.category}
                    </Badge>
                    <h3 className="text-xl font-semibold text-white mb-2">
                      {project.title}
                    </h3>
                  </div>
                </div>

                <div className="p-6">
                  <p className="text-muted-foreground mb-4 line-clamp-2">
                    {project.description}
                  </p>

                  <div className="grid grid-cols-3 gap-4 mb-4 text-center">
                    {Object.entries(project.metrics).map(([key, value], i) => (
                      <div key={key} className="space-y-1">
                        <div className="text-lg font-semibold text-primary">{value}</div>
                        <div className="text-xs text-muted-foreground capitalize">{key}</div>
                      </div>
                    ))}
                  </div>

                  <div className="flex flex-wrap gap-2 mb-4">
                    {project.tech.slice(0, 4).map((tech) => (
                      <Badge key={tech} variant="outline" className="text-xs">
                        {tech}
                      </Badge>
                    ))}
                    {project.tech.length > 4 && (
                      <Badge variant="outline" className="text-xs">
                        +{project.tech.length - 4}
                      </Badge>
                    )}
                  </div>

                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-2 text-sm text-muted-foreground">
                      <Calendar className="w-4 h-4" />
                      <span>{project.date.split(' - ')[1] || project.date.split(' - ')[0]}</span>
                    </div>
                    <div className="flex space-x-2">
                      <Button size="sm" variant="outline">
                        <ExternalLink className="w-4 h-4" />
                      </Button>
                      <Button size="sm" variant="outline">
                        <Github className="w-4 h-4" />
                      </Button>
                    </div>
                  </div>
                </div>
              </Card>
            </motion.div>
          ))}
        </div>

        {/* Featured Project Detail */}
        {filteredProjects.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <Card className="p-8 bg-gradient-to-br from-card via-card to-accent/20">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
                <div className="space-y-6">
                  <div>
                    <Badge variant="secondary" className="mb-2">
                      特色项目
                    </Badge>
                    <h3 className="text-3xl font-bold mb-4">
                      {filteredProjects[selectedProject]?.title}
                    </h3>
                    <p className="text-lg text-muted-foreground leading-relaxed">
                      {filteredProjects[selectedProject]?.longDescription}
                    </p>
                  </div>

                  <div className="flex flex-wrap gap-2">
                    {filteredProjects[selectedProject]?.tech.map((tech) => (
                      <Badge key={tech} variant="outline">
                        {tech}
                      </Badge>
                    ))}
                  </div>

                  <div className="flex space-x-4">
                    <Button className="group">
                      查看项目
                      <ExternalLink className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
                    </Button>
                    <Button variant="outline">
                      <Github className="w-4 h-4 mr-2" />
                      源代码
                    </Button>
                  </div>
                </div>

                <div className="lg:order-first">
                  <img 
                    src={filteredProjects[selectedProject]?.image} 
                    alt={filteredProjects[selectedProject]?.title}
                    className="w-full h-64 lg:h-80 object-cover rounded-lg"
                  />
                </div>
              </div>
            </Card>
          </motion.div>
        )}
      </div>
    </section>
  );
}