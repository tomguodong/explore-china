const translations = {
  zh: {
    nav: {
      home: '首页',
      products: '产品中心',
      services: '服务项目',
      about: '关于我们',
      contact: '联系我们',
      getQuote: '获取报价'
    },
    hero: {
      badge: '一站式中国制造采购平台',
      title: '探索中国制造',
      titleHighlight: '连接全球商机',
      subtitle: '从产品甄选到跨境物流，我们为您提供全链路解决方案。质检、仓储、报关、翻译——您只需要一个合作伙伴。',
      cta1: '浏览产品',
      cta2: '了解更多',
      stats: {
        products: '优质产品',
        countries: '覆盖国家',
        years: '行业经验',
        satisfaction: '客户满意度'
      }
    },
    services: {
      sectionTitle: '一站式全链路服务',
      sectionSubtitle: '从产品寻源到交付上门，我们覆盖跨境贸易的每一个环节',
      items: [
        {
          title: '产品供应',
          desc: '严选中国优质制造产品，涵盖电子、机械、纺织、家居等多个品类，源头直供，品质保障。'
        },
        {
          title: '质量检验',
          desc: '专业质检团队，提供来料检验、过程检验、出货检验全流程品控，确保每件产品符合国际标准。'
        },
        {
          title: '仓储管理',
          desc: '我们在广州、深圳、义乌等主要贸易城市拥有现代化智能仓储中心，总面积超过50,000平方米。仓储系统采用先进的WMS管理软件，实现入库、存储、分拣、打包、贴标等全流程数字化管理。提供1-50㎡微型仓储、51-100㎡迷你仓储、100-1000㎡大型仓储、短期租赁、长期租赁服务。提供冷链仓储以及代收货、代发货、装卸物流服务。'
        },
        {
          title: '快递物流',
          desc: '整合全球主流快递与物流渠道，提供海运、空运、铁路多式联运方案，时效可控。'
        },
        {
          title: '翻译陪同服务',
          desc: '专业翻译人员全程陪同，助力跨境采购无忧沟通'
        },
        {
          title: '报关清关',
          desc: '熟悉各国海关政策，提供专业报关、清关、税务筹划服务，让跨境贸易畅通无阻。'
        },
        {
          title: '原产地证办理',
          desc: '代办各类原产地证书（CO、Form A、Form E等），助力客户享受关税优惠。'
        },
        {
          title: '私人定制',
          desc: '支持OEM/ODM定制服务，从设计打样到批量生产，满足您的个性化需求。'
        }
      ]
    },
    products: {
      sectionTitle: '热门产品分类',
      sectionSubtitle: '精选中国优质制造，覆盖多个行业领域',
      categories: [
        {
          name: '电子产品',
          desc: '智能手机配件、智能家居、消费电子',
          count: '2,800+',
          image: '/images/category-electronics.jpg',
          hotProducts: [
            { name: 'GaN氮化镓多口快充充电器', desc: '4端口Type-C快充，支持多设备同时充电' },
            { name: '10000mAh数显移动电源', desc: 'PD22.5W快充，LED电量显示，超薄磁吸设计' },
            { name: 'M52无线睡眠耳机', desc: '入耳式高清音质，专为侧睡设计' },
            { name: '智能投影仪（家用4K）', desc: '高流明，支持手机投屏，家庭影院级体验' }
          ]
        },
        {
          name: '机械设备',
          desc: '工业设备、五金工具、自动化组件',
          count: '1,500+',
          image: '/images/category-machinery.jpg',
          hotProducts: [
            { name: '光纤激光切割机', desc: 'CNC金属光纤激光切割，适用于精密制造' },
            { name: '无刷电动工具套装', desc: '220V工业级无刷电机，支持OEM定制' },
            { name: '半自动打包机', desc: '纸箱捆扎机，电商仓储物流必备' },
            { name: '气动双工位烫画机', desc: '40x60底座加高款，热转印专用' }
          ]
        },
        {
          name: '纺织服装',
          desc: '面料、成衣、家纺、时尚配饰',
          count: '3,200+',
          image: '/images/category-textiles.jpg',
          hotProducts: [
            { name: '数码印花粘胶面料', desc: '2025流行花卉图案，氨纶弹力' },
            { name: '天丝棉麻混纺针织面料', desc: '天丝、莫代尔多元材质，夏季热销' },
            { name: '桑蚕丝羊绒混纺针织衫', desc: '80%桑蚕丝+18%山羊绒，高端女装爆款' },
            { name: '纯棉四件套/ins风抱枕套', desc: '长期热销款，价格控制在50元以内' }
          ]
        },
        {
          name: '家居用品',
          desc: '厨房用品、卫浴、家具、装饰品',
          count: '2,100+',
          image: '/images/category-home.jpg',
          hotProducts: [
            { name: '智能温控系统/智能灯泡', desc: 'IoT智能家居设备，APP远程控制' },
            { name: '厨房收纳盒/多功能衣架', desc: '实用性强、复购率高，直播爆款' },
            { name: '电动颈椎按摩枕', desc: 'U型加热，旅行车载家用两用' },
            { name: '新中式实木家具', desc: '简约设计+文化内涵，东南亚市场新宠' }
          ]
        },
        {
          name: '汽车配件',
          desc: '汽车零部件、摩托车配件、改装件',
          count: '980+',
          image: '/images/category-auto.jpg',
          hotProducts: [
            { name: '新能源车充电桩散热模块', desc: '高温耐受性强，中东市场增长超200%' },
            { name: '车载智能OBD诊断仪', desc: '支持全车系统检测，利润率可达50%' },
            { name: '镁合金轻量化轮毂', desc: '汽车改装市场热门，eBay销量增长10倍' },
            { name: '碳纤维外观改装件', desc: '轻量化改装件，全球市场规模超520亿美元' }
          ]
        },
        {
          name: '建材五金',
          desc: '建筑材料、装饰材料、五金配件',
          count: '1,800+',
          image: '/images/category-building.jpg',
          hotProducts: [
            { name: '智能门锁', desc: '指纹/密码/刷卡/APP多种开锁方式，年增长超30%' },
            { name: '厨卫五金套装', desc: '纳米涂层、抗菌表面，恒温花洒/静音地漏' },
            { name: '充电桩安装配件', desc: '防水电缆接头、镀锌螺栓，新能源配套' },
            { name: '模块化门窗五金配件', desc: '线条简约+模块组合，出口标准化产品' }
          ]
        }
      ],
      viewAll: '查看全部产品'
    },
    whyUs: {
      sectionTitle: '为什么选择 Explore China',
      sectionSubtitle: '我们不只是供应商，更是您值得信赖的长期合作伙伴',
      items: [
        {
          title: '源头直供',
          desc: '直接对接中国工厂，省去中间环节，为您提供最具竞争力的价格。',
          icon: 'factory'
        },
        {
          title: '品质保障',
          desc: '严格的供应商准入体系和全流程质检，确保每一件产品达到国际标准。',
          icon: 'shield'
        },
        {
          title: '高效物流',
          desc: '整合全球物流资源，提供海运、空运、快递等多种运输方案，时效可控。',
          icon: 'truck'
        },
        {
          title: '专业团队',
          desc: '拥有多年跨境贸易经验的专业团队，提供从询盘到交付的全程服务。',
          icon: 'users'
        },
        {
          title: '多语言服务',
          desc: '支持中文、英语、越南语、西班牙语、意大利语，沟通无障碍。',
          icon: 'languages'
        },
        {
          title: '售后无忧',
          desc: '完善的售后服务体系，快速响应客户需求，解决您的后顾之忧。',
          icon: 'headphones'
        }
      ]
    },
    cta: {
      title: '准备好开启中国采购之旅了吗？',
      subtitle: '无论您是小型零售商还是大型批发商，我们都能为您提供量身定制的采购方案。',
      btn1: '立即咨询',
      btn2: '下载产品目录'
    },
    about: {
      sectionTitle: '关于 Explore China',
      sectionSubtitle: '扎根中国，服务全球',
      p1: 'Explore China 是一家专注于跨境贸易服务的综合性平台，总部位于中国广州。我们依托中国强大的制造能力，致力于为全球买家提供优质的中国制造产品及一站式贸易服务。',
      p2: '我们的团队由经验丰富的国际贸易专业人士组成，精通多国语言，熟悉各国贸易法规和海关政策。从产品寻源、质量检验到物流配送、报关清关，我们为每一位客户提供全链路、个性化的解决方案。',
      p3: '多年来，我们已成功服务来自东南亚、欧洲、南美、非洲等地区的数千家客户，帮助他们高效、安全地完成中国采购，实现商业价值的最大化。',
      values: [
        {
          title: '诚信',
          desc: '以诚信为本，建立长期互信的合作关系'
        },
        {
          title: '专业',
          desc: '以专业能力，提供高品质的服务体验'
        },
        {
          title: '高效',
          desc: '以高效执行，为客户创造最大商业价值'
        },
        {
          title: '创新',
          desc: '以创新思维，持续优化服务流程与体验'
        }
      ]
    },
    contact: {
      sectionTitle: '联系我们',
      sectionSubtitle: '我们随时准备为您提供帮助',
      modalSubtitle: '请选择您偏好的联系方式',
      info: {
        address: '中国广东省深圳市龙岗区平安大道1号2栋10楼',
        email: 'gwt1502@163.com / yuchouchou11@163.com',
        phone: '+86 139 2365 8327',
        whatsapp: '+86 13923658328',
        hours: '周一至周五 9:00 - 18:00 (GMT+8)'
      },
      form: {
        name: '您的姓名',
        email: '电子邮箱',
        phone: '联系电话',
        company: '公司名称',
        message: '请描述您的需求...',
        submit: '发送消息',
        success: '消息已发送，我们将尽快回复您！'
      }
    },
    footer: {
      desc: '一站式中国制造采购平台，为全球买家提供优质产品与全链路贸易服务。',
      quickLinks: '快速链接',
      services: '服务项目',
      contactUs: '联系方式',
      copyright: '© 2026 Explore China. 保留所有权利。',
      privacy: '隐私政策',
      terms: '服务条款'
    },
    page: {
      backToHome: '返回首页',
      learnMore: '了解更多',
      ourFeatures: '我们的优势',
      ourProcess: '服务流程',
      relatedServices: '相关服务',
      relatedProducts: '相关产品',
      viewAll: '查看全部',
      sendInquiry: '发送询盘',
      hotProducts: '热销产品',
      hotProductsDesc: '精选平台热销爆款，品质保障，全球发货',
      clientPromise: '我们的承诺',
      promiseQuality: '品质承诺',
      promiseQualityDesc: '所有产品均经过严格质检，不合格全额退款',
      promiseDelivery: '交期承诺',
      promiseDeliveryDesc: '承诺交期内交付，延期按天赔偿',
      promiseService: '服务承诺',
      promiseServiceDesc: '7×24小时在线客服，随时响应您的需求',
      promisePartner: '伙伴承诺',
      promisePartnerDesc: '不仅做供应商，更做您长期可靠的贸易伙伴',
      cooperativeSuppliers: '合作供应商',
      qualityRate: '合格率',
      responseTime: '响应时间',
      exportCountries: '出口国家',
      qualityAssured: '品质保障',
      qualityAssuredDesc: '全流程质检，ISO认证',
      globalShipping: '全球发货',
      globalShippingDesc: '海陆空多式联运',
      fastDelivery: '快速交货',
      fastDeliveryDesc: '15-30天快速交付',
      exportExperience: '出口经验',
      exportExperienceDesc: '80+国家出口经验',
    },
    serviceDetail: [
      {
        title: '产品供应',
        subtitle: '严选中国优质制造，源头直供全球买家',
        description: '我们的产品供应服务覆盖电子、机械、纺织、家居、汽车配件、建材等六大核心品类，与全国超过5000家经过严格审核的优质工厂建立了长期合作关系。通过源头直供模式，我们帮助全球买家省去中间环节，获得最具竞争力的价格和最可靠的产品品质。',
        features: [
          {
            title: '源头直供',
            desc: '直接对接中国优质工厂，省去中间商差价，确保价格优势和产品质量。'
          },
          {
            title: '品类齐全',
            desc: '覆盖电子产品、机械设备、纺织服装、家居用品、汽车配件、建材五金等核心品类。'
          },
          {
            title: '灵活采购',
            desc: '支持小批量试单和大规模批量采购，满足不同规模买家的需求。'
          },
          {
            title: '品质保障',
            desc: '严格的供应商准入审核体系，每家合作工厂均经过实地考察和资质认证。'
          }
        ],
        process: [
          {
            title: '需求沟通',
            desc: '深入了解客户的产品需求、规格参数、预算范围和交货时间要求。'
          },
          {
            title: '工厂匹配',
            desc: '根据需求从合作工厂库中精准匹配最合适的供应商，安排实地考察。'
          },
          {
            title: '样品确认',
            desc: '协调工厂提供样品，安排质检团队进行样品检测，确保符合客户标准。'
          },
          {
            title: '批量生产',
            desc: '确认订单后全程跟进生产进度，配合质检确保批量产品品质一致。'
          }
        ]
      },
      {
        title: '质量检验',
        subtitle: '全流程专业品控，确保每件产品符合国际标准',
        description: '我们的质量检验服务贯穿整个采购流程，从原材料入库到成品出货，提供来料检验（IQC）、过程检验（IPQC）、出货检验（OQC）全流程品控。我们的质检团队拥有丰富的行业经验，熟悉CE、FCC、RoHS、UL等国际认证标准。',
        features: [
          {
            title: '全流程品控',
            desc: '提供来料检验、过程检验、出货检验三大环节的完整品质控制服务。'
          },
          {
            title: '国际标准',
            desc: '熟悉CE、FCC、RoHS、UL等国际认证标准，确保产品符合目标市场要求。'
          },
          {
            title: '专业报告',
            desc: '每次检验均出具详细的质检报告，包含照片、数据和改进建议。'
          },
          {
            title: '第三方合作',
            desc: '与SGS、TUV、BV等国际知名检测机构合作，提供权威第三方检测服务。'
          }
        ],
        process: [
          {
            title: '检验方案制定',
            desc: '根据产品类型和客户要求，制定详细的检验标准和抽样方案（AQL标准）。'
          },
          {
            title: '现场检验',
            desc: '质检工程师前往工厂现场，按照检验方案进行全面的产品检测和记录。'
          },
          {
            title: '报告出具',
            desc: '检验完成后24小时内出具详细质检报告，包含检验数据、照片和结论。'
          },
          {
            title: '整改跟进',
            desc: '对发现的问题提供整改建议，并跟进工厂的整改措施直至问题解决。'
          }
        ]
      },
      {
        title: '仓储管理',
        subtitle: '现代化智能仓储，安全高效的货物管理方案',
        description: '我们在广州、深圳、义乌等主要贸易城市拥有现代化智能仓储中心，总面积超过50,000平方米。仓储系统采用先进的WMS管理软件，实现入库、存储、分拣、打包、贴标等全流程数字化管理。',
        features: [
          {
            title: '智能管理',
            desc: '采用先进的WMS仓储管理系统，实现库存实时监控和全流程数字化管理。'
          },
          {
            title: '一站服务',
            desc: '提供入库验收、分拣打包、贴标换标、重新包装等一站式仓储增值服务。'
          },
          {
            title: '安全保障',
            desc: '24小时安保监控、消防系统、温湿度控制，确保货物安全无损。'
          },
          {
            title: '灵活计费',
            desc: '提供按体积、按件数、按时长等多种灵活计费方式，降低客户仓储成本。'
          }
        ],
        process: [
          {
            title: '入库登记',
            desc: '货物到达后进行数量清点、外包装检查，录入WMS系统并分配存储位置。'
          },
          {
            title: '在库管理',
            desc: '定期盘点库存，监控货物状态，提供实时库存报告给客户。'
          },
          {
            title: '订单处理',
            desc: '根据客户指令进行分拣、打包、贴标等操作，支持多目的地拆分发运。'
          },
          {
            title: '出库发运',
            desc: '核对出库信息，安排物流取件，确保货物按时准确地送达目的地。'
          }
        ]
      },
      {
        title: '快递物流',
        subtitle: '整合全球物流资源，时效可控的跨境运输方案',
        description: '我们与DHL、FedEx、UPS、TNT等国际快递巨头以及马士基、中远海运等知名船公司建立了深度合作关系，能够为客户提供海运、空运、铁路、快递等多种运输方式。',
        features: [
          {
            title: '多式联运',
            desc: '整合海运、空运、铁路、快递多种运输方式，根据需求灵活组合最优方案。'
          },
          {
            title: '全程追踪',
            desc: '提供实时物流追踪服务，客户可随时查看货物的位置和运输状态。'
          },
          {
            title: '优势运价',
            desc: '与各大物流公司长期合作，享受优惠运价，为客户节省物流成本。'
          },
          {
            title: '门到门服务',
            desc: '提供从工厂到客户仓库的门到门全程物流服务，省心省力。'
          }
        ],
        process: [
          {
            title: '方案设计',
            desc: '根据货物类型、重量、体积、目的地和时效要求，设计最优运输方案和报价。'
          },
          {
            title: '订舱安排',
            desc: '向船公司或航空公司订舱，安排提货、装箱、报关等前置环节。'
          },
          {
            title: '在途跟踪',
            desc: '全程监控货物运输状态，及时处理运输过程中的异常情况。'
          },
          {
            title: '签收确认',
            desc: '货物到达目的地后协助清关派送，确认客户签收并处理售后问题。'
          }
        ]
      },
      {
        title: '翻译陪同服务',
        subtitle: '专业翻译人员全程陪同，助力跨境采购无忧沟通',
        description: '我们为您匹配专业的翻译陪同人员，在工厂参观、商务谈判、展会采购、验货出货等全流程中提供现场翻译服务。我们的翻译人员精通中文及目标语言，熟悉国际贸易流程和各行业专业术语，确保您在中国的每一次商务活动都能顺畅沟通。',
        features: [
          {
            title: '全程陪同翻译',
            desc: '从接机到送机，翻译人员全程陪同，覆盖工厂参观、商务洽谈、合同签署等所有场景。'
          },
          {
            title: '专业行业背景',
            desc: '翻译人员具备国际贸易背景，熟悉电子产品、机械设备、纺织服装等行业专业术语。'
          },
          {
            title: '灵活服务方案',
            desc: '提供按天、按周、按项目等多种服务方案，满足不同采购行程的需求。'
          },
          {
            title: '透明收费标准',
            desc: '服务费用明码标价，无隐藏收费，包含翻译人员差旅费用，让您预算可控。'
          }
        ],
        process: [
          {
            title: '需求沟通',
            desc: '了解您的采购行程、翻译语言需求、行业领域和服务时间安排。'
          },
          {
            title: '匹配翻译',
            desc: '根据您的需求匹配最合适的翻译人员，确认行程和服务细节。'
          },
          {
            title: '全程陪同',
            desc: '翻译人员按约定时间地点集合，全程提供专业翻译和沟通协助服务。'
          },
          {
            title: '服务反馈',
            desc: '服务结束后收集反馈，持续优化翻译服务质量。'
          }
        ]
      },
      {
        title: '报关清关',
        subtitle: '熟悉各国海关政策，让跨境贸易畅通无阻',
        description: '我们的报关清关团队拥有丰富的实务经验，熟悉中国及全球主要贸易国家和地区的海关政策、关税税率和检验检疫要求。我们提供专业的出口报关、进口清关、税务筹划、合规咨询等服务。',
        features: [
          {
            title: '政策精通',
            desc: '熟悉中国及全球主要贸易国家的海关政策、关税税率和检验检疫要求。'
          },
          {
            title: '高效通关',
            desc: '专业的报关团队和电子化报关系统，确保货物快速通过海关。'
          },
          {
            title: '税务筹划',
            desc: '合理利用自由贸易协定和关税优惠政策，为客户降低进口税负。'
          },
          {
            title: '合规保障',
            desc: '确保所有报关单证齐全合规，避免因申报问题导致的通关延误和罚款。'
          }
        ],
        process: [
          {
            title: '单证审核',
            desc: '审核发票、装箱单、合同、原产地证等报关单证，确保信息准确完整。'
          },
          {
            title: '申报报关',
            desc: '通过电子口岸系统向海关进行报关申报，办理税费缴纳手续。'
          },
          {
            title: '查验配合',
            desc: '如遇海关查验，配合完成查验工作，及时沟通解决查验中发现的问题。'
          },
          {
            title: '放行提货',
            desc: '海关放行后安排提货和后续运输，确保货物按时送达客户指定地点。'
          }
        ]
      },
      {
        title: '原产地证办理',
        subtitle: '代办各类原产地证书，助力客户享受关税优惠',
        description: '我们代办各类原产地证书，包括一般原产地证（CO）、普惠制原产地证（Form A）、中国-东盟自由贸易区原产地证（Form E）等。通过合理运用原产地证，客户可以享受进口国关税减免优惠。',
        features: [
          {
            title: '证书种类全',
            desc: '可办理CO、Form A、Form E、Form P、Form F等各类原产地证书。'
          },
          {
            title: '快速出证',
            desc: '一般原产地证当天出证，各类Form证书1-3个工作日内完成办理。'
          },
          {
            title: '关税优惠',
            desc: '帮助客户充分利用自由贸易协定，享受进口国关税减免优惠。'
          },
          {
            title: '专业指导',
            desc: '提供原产地证种类选择和填制指导，确保证书信息准确无误。'
          }
        ],
        process: [
          {
            title: '证书评估',
            desc: '根据货物信息、出口目的国和贸易条款，评估最适合的原产地证种类。'
          },
          {
            title: '资料准备',
            desc: '指导客户准备发票、装箱单等申请材料，填写原产地证申请表。'
          },
          {
            title: '申请办理',
            desc: '向贸促会或海关提交申请，跟进审批进度，及时处理审批反馈。'
          },
          {
            title: '证书交付',
            desc: '证书获批后第一时间交付客户，同时提供电子版备份存档。'
          }
        ]
      },
      {
        title: '私人定制',
        subtitle: 'OEM/ODM定制服务，从设计到生产的全流程支持',
        description: '我们提供专业的OEM和ODM定制服务，帮助客户打造属于自己的品牌产品。从产品设计、3D建模、手板制作到模具开发、批量生产、包装设计，我们提供从创意到成品的完整解决方案。',
        features: [
          {
            title: 'OEM定制',
            desc: '按照客户提供的样品或设计图纸进行生产，支持外观、材质、颜色等全方位定制。'
          },
          {
            title: 'ODM设计',
            desc: '根据客户的产品理念和市场需求，提供从概念设计到成品生产的完整方案。'
          },
          {
            title: '打样快速',
            desc: '拥有专业打样团队和设备，一般7-15个工作日内完成样品制作。'
          },
          {
            title: '品牌包装',
            desc: '提供品牌Logo设计、包装设计、说明书制作等品牌化配套服务。'
          }
        ],
        process: [
          {
            title: '需求沟通',
            desc: '详细了解客户的定制需求，包括产品功能、外观设计、材质要求和目标市场。'
          },
          {
            title: '设计打样',
            desc: '进行产品设计或3D建模，制作手板样品供客户确认，反复修改直至满意。'
          },
          {
            title: '模具开发',
            desc: '样品确认后进行模具开发和生产工艺制定，确保批量生产的产品一致性。'
          },
          {
            title: '批量生产',
            desc: '按照确认的样品和标准进行批量生产，全程质检确保产品品质。'
          }
        ]
      }
    ],
    productDetail: [
      {
        title: '电子产品',
        subtitle: '中国消费电子制造，品质与创新并重',
        description: '中国是全球最大的电子产品制造基地，我们的电子产品品类涵盖智能手机配件、智能家居设备、消费电子、电脑周边等多个细分领域。所有供应商均通过ISO质量管理体系认证。',
        subcategories: [
          {
            name: '智能手机配件',
            desc: '手机壳、充电器、数据线、无线耳机、屏幕保护膜等热门配件',
            count: '1,200+'
          },
          {
            name: '智能家居设备',
            desc: '智能灯泡、智能插座、安防摄像头、智能门锁等物联网设备',
            count: '680+'
          },
          {
            name: '消费电子',
            desc: '蓝牙音箱、平板电脑、智能手表、运动相机等消费类电子产品',
            count: '520+'
          },
          {
            name: '电脑周边',
            desc: '键盘、鼠标、显示器、USB集线器、移动硬盘等电脑配件',
            count: '400+'
          }
        ]
      },
      {
        title: '机械设备',
        subtitle: '工业级机械设备，性能可靠价格优势明显',
        description: '中国机械设备制造业在全球占据重要地位，合作的供应商均为行业领先企业，产品远销全球100多个国家和地区。',
        subcategories: [
          {
            name: '工业设备',
            desc: '数控机床、激光切割机、注塑机、包装机械等工业生产设备',
            count: '580+'
          },
          {
            name: '五金工具',
            desc: '电动工具、手动工具、气动工具、测量仪器等五金制品',
            count: '420+'
          },
          {
            name: '自动化组件',
            desc: 'PLC控制器、伺服电机、传感器、工业机器人等自动化设备',
            count: '280+'
          },
          {
            name: '工程机械',
            desc: '挖掘机配件、起重机配件、混凝土机械等工程机械及配件',
            count: '220+'
          }
        ]
      },
      {
        title: '纺织服装',
        subtitle: '全球最大纺织服装生产基地，品类丰富品质卓越',
        description: '中国是全球最大的纺织服装生产和出口国，品类涵盖面料、成衣、家纺、时尚配饰等完整产业链。',
        subcategories: [
          {
            name: '面料',
            desc: '棉布、涤纶、丝绸、针织面料、功能性面料等各类纺织面料',
            count: '960+'
          },
          {
            name: '成衣',
            desc: '男装、女装、童装、运动服、工作服等各类服装制品',
            count: '1,100+'
          },
          {
            name: '家纺',
            desc: '床品套件、窗帘、毛巾、地毯等家用纺织品',
            count: '680+'
          },
          {
            name: '时尚配饰',
            desc: '帽子、围巾、手套、箱包、皮带等时尚配饰产品',
            count: '460+'
          }
        ]
      },
      {
        title: '家居用品',
        subtitle: '品类丰富的家居产品，提升生活品质',
        description: '中国家居用品制造业拥有完整的产业链和强大的设计生产能力，所有产品均注重设计美学与实用功能的结合。',
        subcategories: [
          {
            name: '厨房用品',
            desc: '锅具、刀具、餐具、厨房收纳、小家电等厨房相关产品',
            count: '720+'
          },
          {
            name: '卫浴产品',
            desc: '花洒、水龙头、浴室柜、马桶、浴缸等卫浴设备',
            count: '480+'
          },
          {
            name: '家具',
            desc: '客厅家具、卧室家具、办公家具、户外家具等各类家具产品',
            count: '560+'
          },
          {
            name: '装饰品',
            desc: '壁画、花瓶、蜡烛、摆件、灯饰等家居装饰产品',
            count: '340+'
          }
        ]
      },
      {
        title: '汽车配件',
        subtitle: '专业汽车零部件供应，品质符合国际标准',
        description: '中国汽车配件制造业发展迅速，已成为全球重要的汽车零部件供应基地。所有产品均通过IATF 16949质量管理体系认证。',
        subcategories: [
          {
            name: '发动机零部件',
            desc: '活塞、滤清器、火花塞、正时皮带等发动机相关配件',
            count: '320+'
          },
          {
            name: '底盘零部件',
            desc: '刹车片、减震器、悬挂系统、轮毂等底盘相关配件',
            count: '260+'
          },
          {
            name: '车身零部件',
            desc: '保险杠、车灯、后视镜、雨刮器等车身外观配件',
            count: '240+'
          },
          {
            name: '电子电气',
            desc: '车载充电器、行车记录仪、GPS导航、车载音响等电子配件',
            count: '160+'
          }
        ]
      },
      {
        title: '建材五金',
        subtitle: '优质建筑材料和五金配件，满足工程和零售需求',
        description: '中国是全球最大的建筑材料生产国，产品广泛应用于住宅建筑、商业工程、基础设施建设等场景。',
        subcategories: [
          {
            name: '建筑材料',
            desc: '水泥、瓷砖、钢材、玻璃、保温材料等基础建筑材料',
            count: '520+'
          },
          {
            name: '装饰材料',
            desc: '地板、壁纸、涂料、吊顶、石材等室内装饰材料',
            count: '480+'
          },
          {
            name: '五金配件',
            desc: '门锁、合页、螺丝、水管、电线等五金配件',
            count: '560+'
          },
          {
            name: '卫浴五金',
            desc: '水龙头、花洒支架、毛巾架、置物架等卫浴五金产品',
            count: '240+'
          }
        ]
      }
    ],
    whyUsDetail: {
      title: '为什么选择 Explore China',
      subtitle: '六大核心优势，让您的跨境采购省心、省力、省成本',
      items: [
        {
          title: '源头直供，价格最优',
          desc: '我们直接对接中国5000+家经过严格审核的优质工厂，省去所有中间环节。客户平均节省15%-30%的采购成本。',
          features: [
            '直接工厂对接，零中间商差价',
            '5000+合作工厂资源',
            '平均节省15%-30%采购成本'
          ]
        },
        {
          title: '全流程品控，品质无忧',
          desc: '从供应商准入到出货检验的完整品控体系，配合SGS、TUV等国际第三方检测机构。',
          features: [
            'IQC/IPQC/OQC全流程品控',
            '合作SGS/TUV/BV等国际机构',
            'CE/FCC/RoHS等国际标准认证'
          ]
        },
        {
          title: '一站式服务，省时省力',
          desc: '从产品寻源到报关清关，提供跨境贸易全链路一站式服务。',
          features: [
            '八大核心服务覆盖全链路',
            '一个窗口对接所有需求',
            '从询盘到收货全程托管'
          ]
        },
        {
          title: '多语言团队，沟通无障碍',
          desc: '团队精通中文、英语、越南语、西班牙语、意大利语五种语言。',
          features: [
            '五种核心业务语言支持',
            '专业国际贸易背景译员',
            '商务谈判口译+文件笔译'
          ]
        },
        {
          title: '灵活定制，满足个性需求',
          desc: '提供OEM/ODM定制服务，支持从设计到批量生产的全流程定制。',
          features: [
            'OEM/ODM全流程定制支持',
            '7-15天快速打样',
            '品牌Logo+包装设计配套'
          ]
        },
        {
          title: '售后保障，长期合作',
          desc: '完善的售后服务体系，7x24小时客户服务，快速响应客户需求。',
          features: [
            '7x24小时客户服务',
            '快速响应质量投诉',
            '完善的退换货机制'
          ]
        }
      ]
    }
  },
  en: {
    nav: {
      home: 'Home',
      products: 'Products',
      services: 'Services',
      about: 'About Us',
      contact: 'Contact',
      getQuote: 'Get a Quote'
    },
    hero: {
      badge: 'One-Stop China Sourcing Platform',
      title: 'Explore China',
      titleHighlight: 'Connect to Global Opportunities',
      subtitle: 'From product sourcing to cross-border logistics, we provide end-to-end solutions. Quality inspection, warehousing, customs clearance, translation — you only need one partner.',
      cta1: 'Browse Products',
      cta2: 'Learn More',
      stats: {
        products: 'Quality Products',
        countries: 'Countries Served',
        years: 'Years Experience',
        satisfaction: 'Satisfaction Rate'
      }
    },
    services: {
      sectionTitle: 'One-Stop Full-Chain Services',
      sectionSubtitle: 'From sourcing to doorstep delivery, we cover every step of cross-border trade',
      items: [
        {
          title: 'Product Supply',
          desc: 'Carefully selected premium Chinese manufactured products across electronics, machinery, textiles, home goods and more. Direct from source, quality guaranteed.'
        },
        {
          title: 'Quality Inspection',
          desc: 'Professional QC team providing incoming, in-process, and final inspection to ensure every product meets international standards.'
        },
        {
          title: 'Warehouse Management',
          desc: 'We operate modern intelligent warehousing centers in major trade cities like Guangzhou, Shenzhen, Yiwu, with a total area exceeding 50,000 square meters. Our warehousing system uses advanced WMS software to achieve full-process digital management including receiving, storage, sorting, packaging, and labeling. We provide 1-50㎡ micro warehousing, 51-100㎡ mini warehousing, 100-1000㎡ large warehousing, short-term and long-term rental services. We also offer cold chain warehousing and receiving, shipping, and loading logistics services.'
        },
        {
          title: 'Express & Logistics',
          desc: 'Integrated global express and logistics channels, providing sea freight, air freight, and rail multimodal transport solutions with controllable transit times.'
        },
        {
          title: 'Interpreter Services',
          desc: 'Professional on-site interpreters for seamless business communication'
        },
        {
          title: 'Customs Clearance',
          desc: 'Familiar with customs policies worldwide, providing professional customs declaration, clearance, and tax planning services for smooth cross-border trade.'
        },
        {
          title: 'Certificate of Origin',
          desc: 'Handling various certificates of origin (CO, Form A, Form E, etc.) to help clients enjoy tariff preferences.'
        },
        {
          title: 'Custom Manufacturing',
          desc: 'Supporting OEM/ODM customization services, from design and prototyping to mass production, meeting your personalized needs.'
        }
      ]
    },
    products: {
      sectionTitle: 'Popular Product Categories',
      sectionSubtitle: 'Premium Chinese manufacturing across multiple industries',
      categories: [
        {
          name: 'Electronics',
          desc: 'Phone accessories, smart home, consumer electronics',
          count: '2,800+',
          image: '/images/category-electronics.jpg',
          hotProducts: [
            { name: 'GaN Multi-Port Fast Charger', desc: '4-port Type-C fast charging for multiple devices' },
            { name: '10000mAh Digital Power Bank', desc: 'PD22.5W fast charging with LED display' },
            { name: 'M52 Wireless Sleep Earbuds', desc: 'HD sound quality, designed for side sleeping' },
            { name: 'Smart 4K Home Projector', desc: 'High brightness, phone screen mirroring' }
          ]
        },
        {
          name: 'Machinery',
          desc: 'Industrial equipment, hardware tools, automation',
          count: '1,500+',
          image: '/images/category-machinery.jpg',
          hotProducts: [
            { name: 'Fiber Laser Cutting Machine', desc: 'CNC metal laser cutting for precision manufacturing' },
            { name: 'Brushless Power Tool Set', desc: '220V industrial grade with OEM support' },
            { name: 'Semi-Automatic Packing Machine', desc: 'Carton strapping for e-commerce logistics' },
            { name: 'Pneumatic Heat Press Machine', desc: '40x60 base for heat transfer printing' }
          ]
        },
        {
          name: 'Textiles & Apparel',
          desc: 'Fabrics, garments, home textiles, fashion',
          count: '3,200+',
          image: '/images/category-textiles.jpg',
          hotProducts: [
            { name: 'Digital Print Viscose Fabric', desc: '2025 trendy floral patterns with spandex stretch' },
            { name: 'Tencel Cotton Linen Knit Fabric', desc: 'Multi-material for summer bestsellers' },
            { name: 'Silk Cashmere Blend Knitwear', desc: '80% silk + 18% cashmere, premium womenswear' },
            { name: 'Pure Cotton Bedding Sets', desc: 'Long-term bestsellers under 50 RMB' }
          ]
        },
        {
          name: 'Home & Garden',
          desc: 'Kitchenware, bathroom, furniture, decor',
          count: '2,100+',
          image: '/images/category-home.jpg',
          hotProducts: [
            { name: 'Smart Home Devices', desc: 'IoT devices with APP remote control' },
            { name: 'Kitchen Storage & Organizers', desc: 'High repurchase rate, live streaming hits' },
            { name: 'Electric Neck Massage Pillow', desc: 'U-shaped heated for travel and home' },
            { name: 'New Chinese Solid Wood Furniture', desc: 'Minimalist design for SE Asian markets' }
          ]
        },
        {
          name: 'Auto Parts',
          desc: 'Car parts, motorcycle accessories, mods',
          count: '980+',
          image: '/images/category-auto.jpg',
          hotProducts: [
            { name: 'EV Charging Station Module', desc: 'High temp resistant, 200% growth in ME' },
            { name: 'Smart OBD Diagnostic Tool', desc: 'Full system scan, 50% profit margin' },
            { name: 'Magnesium Alloy Lightweight Wheels', desc: 'eBay sales grew 10x' },
            { name: 'Carbon Fiber Modification Parts', desc: 'Global market exceeds $52 billion' }
          ]
        },
        {
          name: 'Building Materials',
          desc: 'Construction materials, hardware, fittings',
          count: '1,800+',
          image: '/images/category-building.jpg',
          hotProducts: [
            { name: 'Smart Door Lock', desc: 'Fingerprint/password/card/APP, 30% annual growth' },
            { name: 'Kitchen & Bath Hardware Set', desc: 'Nano coating, anti-bacterial surface' },
            { name: 'EV Charging Installation Parts', desc: 'Waterproof connectors, galvanized bolts' },
            { name: 'Modular Window & Door Hardware', desc: 'Minimalist modular design for export' }
          ]
        }
      ],
      viewAll: 'View All Products'
    },
    whyUs: {
      sectionTitle: 'Why Choose Explore China',
      sectionSubtitle: 'We are not just a supplier — we are your trusted long-term partner',
      items: [
        {
          title: 'Direct from Factory',
          desc: 'Direct connection to Chinese factories, eliminating middlemen for the most competitive prices.',
          icon: 'factory'
        },
        {
          title: 'Quality Assurance',
          desc: 'Strict supplier qualification system and full-process QC to ensure every product meets international standards.',
          icon: 'shield'
        },
        {
          title: 'Efficient Logistics',
          desc: 'Integrated global logistics resources with sea, air, and express options for controllable delivery times.',
          icon: 'truck'
        },
        {
          title: 'Expert Team',
          desc: 'Experienced international trade professionals providing end-to-end service from inquiry to delivery.',
          icon: 'users'
        },
        {
          title: 'Multilingual Service',
          desc: 'Supporting Chinese, English, Vietnamese, Spanish, and Italian for barrier-free communication.',
          icon: 'languages'
        },
        {
          title: 'After-Sales Support',
          desc: 'Comprehensive after-sales service system with quick response to customer needs.',
          icon: 'headphones'
        }
      ]
    },
    cta: {
      title: 'Ready to Start Your China Sourcing Journey?',
      subtitle: 'Whether you are a small retailer or a large wholesaler, we can provide a tailored sourcing solution for you.',
      btn1: 'Contact Us Now',
      btn2: 'Download Product Catalog'
    },
    about: {
      sectionTitle: 'About Explore China',
      sectionSubtitle: 'Rooted in China, Serving the World',
      p1: 'Explore China is a comprehensive cross-border trade service platform headquartered in Guangzhou, China. Leveraging China\'s powerful manufacturing capabilities, we are dedicated to providing global buyers with premium Chinese products and one-stop trade services.',
      p2: 'Our team consists of experienced international trade professionals proficient in multiple languages and familiar with trade regulations and customs policies worldwide. From product sourcing and quality inspection to logistics and customs clearance, we provide full-chain, personalized solutions for every client.',
      p3: 'Over the years, we have successfully served thousands of clients from Southeast Asia, Europe, South America, and Africa, helping them efficiently and safely complete their China sourcing and maximize business value.',
      values: [
        {
          title: 'Integrity',
          desc: 'Building long-term trusted partnerships based on honesty'
        },
        {
          title: 'Professionalism',
          desc: 'Delivering high-quality service with professional expertise'
        },
        {
          title: 'Efficiency',
          desc: 'Creating maximum business value through efficient execution'
        },
        {
          title: 'Innovation',
          desc: 'Continuously optimizing processes and experiences with innovative thinking'
        }
      ]
    },
    contact: {
      sectionTitle: 'Contact Us',
      sectionSubtitle: 'We are ready to help you anytime',
      modalSubtitle: 'Please select your preferred contact method',
      info: {
        address: 'Zhujiang New Town, Tianhe District, Guangzhou, China',
        email: 'gwt1502@163.com / yuchouchou11@163.com',
        phone: '+86 139 2365 8327',
        whatsapp: '+86 13923658328',
        hours: 'Monday - Friday 9:00 - 18:00 (GMT+8)'
      },
      form: {
        name: 'Your Name',
        email: 'Email Address',
        phone: 'Phone Number',
        company: 'Company Name',
        message: 'Describe your requirements...',
        submit: 'Send Message',
        success: 'Message sent! We will reply as soon as possible!'
      }
    },
    footer: {
      desc: 'One-stop China sourcing platform providing premium products and full-chain trade services for global buyers.',
      quickLinks: 'Quick Links',
      services: 'Services',
      contactUs: 'Contact Us',
      copyright: '© 2026 Explore China. All rights reserved.',
      privacy: 'Privacy Policy',
      terms: 'Terms of Service'
    },
    page: {
      backToHome: 'Back to Home',
      learnMore: 'Learn More',
      ourFeatures: 'Our Features',
      ourProcess: 'Our Process',
      relatedServices: 'Related Services',
      relatedProducts: 'Related Products',
      viewAll: 'View All',
      sendInquiry: 'Send Inquiry',
      hotProducts: 'Hot Products',
      hotProductsDesc: 'Curated bestsellers with quality assurance, worldwide shipping',
      clientPromise: 'Our Promise',
      promiseQuality: 'Quality Promise',
      promiseQualityDesc: 'All products undergo strict quality control, full refund if unqualified',
      promiseDelivery: 'Delivery Promise',
      promiseDeliveryDesc: 'Committed to on-time delivery, compensation for delays',
      promiseService: 'Service Promise',
      promiseServiceDesc: '7×24 hours online support, responding to your needs anytime',
      promisePartner: 'Partnership Promise',
      promisePartnerDesc: 'Not just a supplier, but your long-term reliable trade partner',
      cooperativeSuppliers: 'Cooperative Suppliers',
      qualityRate: 'Quality Rate',
      responseTime: 'Response Time',
      exportCountries: 'Export Countries',
      qualityAssured: 'Quality Assured',
      qualityAssuredDesc: 'Full-process quality control, ISO certification',
      globalShipping: 'Global Shipping',
      globalShippingDesc: 'Multi-modal transport: sea, land, and air',
      fastDelivery: 'Fast Delivery',
      fastDeliveryDesc: '15-30 days fast delivery',
      exportExperience: 'Export Experience',
      exportExperienceDesc: '80+ countries export experience',
    },
    serviceDetail: [
      {
        title: 'Product Supply',
        subtitle: 'Premium Chinese Manufacturing, Direct from Source to Global Buyers',
        description: 'Our product supply service covers six core categories including electronics, machinery, textiles, home goods, auto parts, and building materials. We have established long-term partnerships with over 5,000 rigorously vetted premium factories across China.',
        features: [
          {
            title: 'Direct from Source',
            desc: 'Direct connection to premium Chinese factories, eliminating middleman markups for price advantages and quality assurance.'
          },
          {
            title: 'Comprehensive Categories',
            desc: 'Covering electronics, machinery, textiles, home goods, auto parts, and building materials.'
          },
          {
            title: 'Flexible Procurement',
            desc: 'Supporting small trial orders and large-scale bulk procurement to meet the needs of buyers of all sizes.'
          },
          {
            title: 'Quality Assurance',
            desc: 'Strict supplier qualification and audit system with on-site inspection and certification.'
          }
        ],
        process: [
          {
            title: 'Requirement Analysis',
            desc: 'Deep understanding of client product needs, specifications, budget range, and delivery timeline.'
          },
          {
            title: 'Factory Matching',
            desc: 'Precisely matching the most suitable suppliers from our factory database with on-site visits.'
          },
          {
            title: 'Sample Confirmation',
            desc: 'Coordinating factories to provide samples with QC team testing to ensure compliance.'
          },
          {
            title: 'Mass Production',
            desc: 'Full production progress tracking after order confirmation with quality inspection.'
          }
        ]
      },
      {
        title: 'Quality Inspection',
        subtitle: 'Full-Process Professional QC Ensuring International Standards',
        description: 'Our quality inspection service covers the entire procurement process with IQC, IPQC, and OQC. Our QC team is familiar with CE, FCC, RoHS, UL and other international certification standards.',
        features: [
          {
            title: 'Full-Process QC',
            desc: 'Complete quality control across incoming, in-process, and outgoing inspection.'
          },
          {
            title: 'International Standards',
            desc: 'Familiar with CE, FCC, RoHS, UL and other international certification standards.'
          },
          {
            title: 'Professional Reports',
            desc: 'Detailed inspection reports with photos, data, and improvement recommendations.'
          },
          {
            title: 'Third-Party Partnerships',
            desc: 'Partnerships with SGS, TUV, BV and other internationally recognized testing organizations.'
          }
        ],
        process: [
          {
            title: 'Inspection Planning',
            desc: 'Developing detailed inspection standards and sampling plans (AQL) based on product type.'
          },
          {
            title: 'On-Site Inspection',
            desc: 'QC engineers visit factories for comprehensive testing per the inspection plan.'
          },
          {
            title: 'Report Generation',
            desc: 'Detailed QC reports within 24 hours including data, photos, and conclusions.'
          },
          {
            title: 'Corrective Follow-up',
            desc: 'Improvement recommendations and tracking of factory corrective actions.'
          }
        ]
      },
      {
        title: 'Warehousing',
        subtitle: 'Modern Smart Warehousing for Safe and Efficient Goods Management',
        description: 'We operate modern smart warehousing centers in Guangzhou, Shenzhen, and Yiwu with over 50,000 square meters. Our WMS system enables digital management of receiving, storage, sorting, packing, and labeling.',
        features: [
          {
            title: 'Smart Management',
            desc: 'Advanced WMS system with real-time inventory monitoring and digital management.'
          },
          {
            title: 'One-Stop Services',
            desc: 'Value-added services including receiving, sorting, packing, labeling, and repackaging.'
          },
          {
            title: 'Security Assurance',
            desc: '24/7 security monitoring, fire suppression, and climate control.'
          },
          {
            title: 'Flexible Pricing',
            desc: 'Multiple billing options by volume, piece count, or duration to reduce costs.'
          }
        ],
        process: [
          {
            title: 'Receiving & Registration',
            desc: 'Quantity verification, packaging inspection, WMS entry and storage allocation.'
          },
          {
            title: 'Inventory Management',
            desc: 'Regular audits, cargo status monitoring, and real-time inventory reports.'
          },
          {
            title: 'Order Processing',
            desc: 'Sorting, packing, and labeling per client instructions with multi-destination support.'
          },
          {
            title: 'Dispatch & Shipping',
            desc: 'Outbound verification, logistics pickup arrangement, and timely delivery.'
          }
        ]
      },
      {
        title: 'Express & Logistics',
        subtitle: 'Integrated Global Logistics with Controllable Transit Times',
        description: 'We partner with DHL, FedEx, UPS, TNT and leading shipping lines like Maersk and COSCO to offer sea freight, air freight, rail, and express delivery with full shipment tracking.',
        features: [
          {
            title: 'Multimodal Transport',
            desc: 'Integrated sea, air, rail, and express options flexibly combined.'
          },
          {
            title: 'Full Tracking',
            desc: 'Real-time logistics tracking for clients to check cargo location anytime.'
          },
          {
            title: 'Competitive Rates',
            desc: 'Long-term partnerships with major logistics companies for preferential rates.'
          },
          {
            title: 'Door-to-Door Service',
            desc: 'Complete door-to-door logistics from factory to client warehouse.'
          }
        ],
        process: [
          {
            title: 'Solution Design',
            desc: 'Optimal transport plans based on cargo type, weight, volume, and destination.'
          },
          {
            title: 'Booking & Arrangement',
            desc: 'Booking with carriers, arranging pickup, container loading, and customs.'
          },
          {
            title: 'Transit Monitoring',
            desc: 'Full monitoring of cargo status with prompt anomaly handling.'
          },
          {
            title: 'Delivery Confirmation',
            desc: 'Customs clearance and delivery assistance with receipt confirmation.'
          }
        ]
      },
      {
        title: 'Interpreter & Translation Services',
        subtitle: 'Professional On-Site Interpreters for Seamless Business Communication',
        description: 'We match you with professional on-site interpreters for factory visits, business negotiations, trade shows, and quality inspections. Our interpreters are fluent in Chinese and your target language, experienced in international trade, and knowledgeable in industry-specific terminology.',
        features: [
          {
            title: 'Full-Process Accompaniment',
            desc: 'From airport pickup to drop-off, our interpreters accompany you through factory tours, negotiations, and contract signing.'
          },
          {
            title: 'Industry Expertise',
            desc: 'Interpreters with international trade background, familiar with electronics, machinery, textiles and more.'
          },
          {
            title: 'Flexible Service Plans',
            desc: 'Daily, weekly, or project-based plans to suit different procurement schedules.'
          },
          {
            title: 'Transparent Pricing',
            desc: 'Clear pricing with no hidden fees, including interpreter travel expenses.'
          }
        ],
        process: [
          {
            title: 'Requirement Discussion',
            desc: 'Understanding your itinerary, language needs, industry focus, and schedule.'
          },
          {
            title: 'Interpreter Matching',
            desc: 'Matching the best interpreter for your needs and confirming service details.'
          },
          {
            title: 'On-Site Accompaniment',
            desc: 'Professional interpretation and communication support throughout your trip.'
          },
          {
            title: 'Feedback & Review',
            desc: 'Post-service feedback collection for continuous quality improvement.'
          }
        ]
      },
      {
        title: 'Customs Clearance',
        subtitle: 'Expert Knowledge of Global Customs Policies',
        description: 'Our customs clearance team has extensive experience with customs policies, tariff rates, and inspection requirements in China and major trading countries worldwide.',
        features: [
          {
            title: 'Policy Expertise',
            desc: 'Deep knowledge of customs policies and tariff rates in major trading nations.'
          },
          {
            title: 'Efficient Clearance',
            desc: 'Professional team and electronic declaration systems for rapid processing.'
          },
          {
            title: 'Tax Planning',
            desc: 'Strategic use of free trade agreements to reduce import tax burden.'
          },
          {
            title: 'Compliance Assurance',
            desc: 'Complete and compliant documentation to avoid delays and penalties.'
          }
        ],
        process: [
          {
            title: 'Document Review',
            desc: 'Reviewing invoices, packing lists, contracts, and certificates of origin.'
          },
          {
            title: 'Declaration & Filing',
            desc: 'Electronic customs declaration and tax payment processing.'
          },
          {
            title: 'Inspection Coordination',
            desc: 'Coordinating customs inspections and resolving issues promptly.'
          },
          {
            title: 'Release & Pickup',
            desc: 'Cargo pickup and onward transport after customs release.'
          }
        ]
      },
      {
        title: 'Certificate of Origin',
        subtitle: 'Handling Various Certificates for Tariff Preferences',
        description: 'We handle various certificates of origin including CO, Form A, Form E, Form P, and Form F to help clients enjoy import tariff reductions.',
        features: [
          {
            title: 'Comprehensive Types',
            desc: 'Handling CO, Form A, Form E, Form P, Form F and various other certificates.'
          },
          {
            title: 'Fast Issuance',
            desc: 'Same-day CO issuance; 1-3 business days for Form certificates.'
          },
          {
            title: 'Tariff Benefits',
            desc: 'Helping clients leverage free trade agreements for tariff reductions.'
          },
          {
            title: 'Professional Guidance',
            desc: 'Guidance on certificate type selection and accurate form completion.'
          }
        ],
        process: [
          {
            title: 'Certificate Assessment',
            desc: 'Evaluating the most suitable certificate based on cargo and destination.'
          },
          {
            title: 'Document Preparation',
            desc: 'Guiding clients in preparing application materials and forms.'
          },
          {
            title: 'Application Processing',
            desc: 'Submitting to CCPIT or customs with progress tracking.'
          },
          {
            title: 'Certificate Delivery',
            desc: 'Immediate delivery upon approval with electronic backup.'
          }
        ]
      },
      {
        title: 'Custom Manufacturing',
        subtitle: 'OEM/ODM with Full-Process Support from Design to Production',
        description: 'We provide professional OEM and ODM services to help clients build their own branded products, from design, 3D modeling, and prototyping to mold development and mass production.',
        features: [
          {
            title: 'OEM Customization',
            desc: 'Manufacturing per client samples or drawings with full customization support.'
          },
          {
            title: 'ODM Design',
            desc: 'Complete solutions from concept design to finished production.'
          },
          {
            title: 'Rapid Prototyping',
            desc: 'Professional prototyping team; samples in 7-15 business days.'
          },
          {
            title: 'Brand Packaging',
            desc: 'Brand logo design, packaging design, and manual creation services.'
          }
        ],
        process: [
          {
            title: 'Requirement Discussion',
            desc: 'Detailed understanding of customization needs including function and design.'
          },
          {
            title: 'Design & Prototyping',
            desc: 'Product design or 3D modeling with prototype creation for confirmation.'
          },
          {
            title: 'Mold Development',
            desc: 'Mold development and production planning after sample confirmation.'
          },
          {
            title: 'Mass Production',
            desc: 'Batch production per confirmed standards with full QC.'
          }
        ]
      }
    ],
    productDetail: [
      {
        title: 'Electronics',
        subtitle: 'Chinese Consumer Electronics — Quality Meets Innovation',
        description: 'China is the world\'s largest electronics manufacturing base. Our category covers smartphone accessories, smart home devices, consumer electronics, and computer peripherals. All suppliers are ISO certified.',
        subcategories: [
          {
            name: 'Smartphone Accessories',
            desc: 'Phone cases, chargers, cables, wireless earbuds, screen protectors',
            count: '1,200+'
          },
          {
            name: 'Smart Home Devices',
            desc: 'Smart bulbs, plugs, security cameras, smart locks and IoT devices',
            count: '680+'
          },
          {
            name: 'Consumer Electronics',
            desc: 'Bluetooth speakers, tablets, smartwatches, action cameras',
            count: '520+'
          },
          {
            name: 'Computer Peripherals',
            desc: 'Keyboards, mice, monitors, USB hubs, external drives',
            count: '400+'
          }
        ]
      },
      {
        title: 'Machinery',
        subtitle: 'Industrial-Grade Machinery with Reliable Performance',
        description: 'Chinese machinery manufacturing holds an important global position. Partner suppliers are industry leaders exporting to 100+ countries.',
        subcategories: [
          {
            name: 'Industrial Equipment',
            desc: 'CNC machines, laser cutters, injection molding, packaging machinery',
            count: '580+'
          },
          {
            name: 'Hardware Tools',
            desc: 'Power tools, hand tools, pneumatic tools, measuring instruments',
            count: '420+'
          },
          {
            name: 'Automation Components',
            desc: 'PLC controllers, servo motors, sensors, industrial robots',
            count: '280+'
          },
          {
            name: 'Construction Machinery',
            desc: 'Excavator parts, crane parts, concrete machinery',
            count: '220+'
          }
        ]
      },
      {
        title: 'Textiles & Apparel',
        subtitle: 'World\'s Largest Textile Production Base',
        description: 'China is the world\'s largest textile producer and exporter, covering the complete industry chain from fabrics to fashion accessories.',
        subcategories: [
          {
            name: 'Fabrics',
            desc: 'Cotton, polyester, silk, knit fabrics, functional textiles',
            count: '960+'
          },
          {
            name: 'Garments',
            desc: 'Men\'s, women\'s, children\'s, sportswear, workwear',
            count: '1,100+'
          },
          {
            name: 'Home Textiles',
            desc: 'Bedding, curtains, towels, carpets',
            count: '680+'
          },
          {
            name: 'Fashion Accessories',
            desc: 'Hats, scarves, gloves, bags, belts',
            count: '460+'
          }
        ]
      },
      {
        title: 'Home & Garden',
        subtitle: 'Diverse Home Products for Quality Living',
        description: 'Chinese home goods manufacturing has a complete industry chain with strong design capabilities, balancing aesthetics and functionality.',
        subcategories: [
          {
            name: 'Kitchenware',
            desc: 'Cookware, cutlery, tableware, organizers, small appliances',
            count: '720+'
          },
          {
            name: 'Bathroom Products',
            desc: 'Showerheads, faucets, vanities, toilets, bathtubs',
            count: '480+'
          },
          {
            name: 'Furniture',
            desc: 'Living room, bedroom, office, outdoor furniture',
            count: '560+'
          },
          {
            name: 'Decor',
            desc: 'Wall art, vases, candles, ornaments, lighting',
            count: '340+'
          }
        ]
      },
      {
        title: 'Auto Parts',
        subtitle: 'Professional Auto Parts Meeting International Standards',
        description: 'Chinese auto parts manufacturing has developed rapidly as an important global supply base. All products are IATF 16949 certified.',
        subcategories: [
          {
            name: 'Engine Components',
            desc: 'Pistons, filters, spark plugs, timing belts',
            count: '320+'
          },
          {
            name: 'Chassis Parts',
            desc: 'Brake pads, shock absorbers, suspension, wheels',
            count: '260+'
          },
          {
            name: 'Body Parts',
            desc: 'Bumpers, headlights, mirrors, wipers',
            count: '240+'
          },
          {
            name: 'Electronics',
            desc: 'Car chargers, dash cams, GPS, audio systems',
            count: '160+'
          }
        ]
      },
      {
        title: 'Building Materials',
        subtitle: 'Quality Construction Materials & Hardware',
        description: 'China is the world\'s largest building materials producer, with products used in residential, commercial, and infrastructure projects.',
        subcategories: [
          {
            name: 'Construction Materials',
            desc: 'Cement, tiles, steel, glass, insulation',
            count: '520+'
          },
          {
            name: 'Decorative Materials',
            desc: 'Flooring, wallpaper, paint, ceilings, stone',
            count: '480+'
          },
          {
            name: 'Hardware Fittings',
            desc: 'Locks, hinges, screws, pipes, wires',
            count: '560+'
          },
          {
            name: 'Bathroom Hardware',
            desc: 'Faucets, shower brackets, towel racks, shelves',
            count: '240+'
          }
        ]
      }
    ],
    whyUsDetail: {
      title: 'Why Choose Explore China',
      subtitle: 'Six Core Advantages Making Your Cross-Border Sourcing Hassle-Free',
      items: [
        {
          title: 'Direct from Source, Best Prices',
          desc: 'We connect directly with 5,000+ vetted premium Chinese factories. Clients save an average of 15%-30%.',
          features: [
            'Direct factory connections, zero middleman markup',
            '5,000+ partner factory resources',
            'Average 15%-30% cost savings'
          ]
        },
        {
          title: 'Full-Process QC, Quality Guaranteed',
          desc: 'Complete QC system from supplier qualification to outgoing inspection with SGS, TUV partnerships.',
          features: [
            'IQC/IPQC/OQC full-process quality control',
            'Partnerships with SGS/TUV/BV',
            'CE/FCC/RoHS international certification'
          ]
        },
        {
          title: 'One-Stop Service, Save Time & Effort',
          desc: 'Full-chain one-stop services from sourcing to customs clearance.',
          features: [
            'Eight core services covering the full chain',
            'Single window for all requirements',
            'End-to-end management'
          ]
        },
        {
          title: 'Multilingual Team, Barrier-Free Communication',
          desc: 'Team proficient in Chinese, English, Vietnamese, Spanish, and Italian.',
          features: [
            'Five core business languages supported',
            'Translators with trade backgrounds',
            'Interpretation + document translation'
          ]
        },
        {
          title: 'Flexible Customization, Personalized Solutions',
          desc: 'OEM/ODM customization with full-process support from design to mass production.',
          features: [
            'Full OEM/ODM customization support',
            '7-15 day rapid prototyping',
            'Brand logo + packaging design'
          ]
        },
        {
          title: 'After-Sales Guarantee, Long-Term Partnership',
          desc: 'Comprehensive after-sales system with 7x24 customer support.',
          features: [
            '7x24 customer service support',
            'Rapid quality complaint response',
            'Complete return and exchange mechanism'
          ]
        }
      ]
    }
  },
  vi: {
    nav: {
      home: 'Trang chủ',
      products: 'Sản phẩm',
      services: 'Dịch vụ',
      about: 'Về chúng tôi',
      contact: 'Liên hệ',
      getQuote: 'Nhận báo giá'
    },
    hero: {
      badge: 'Nền tảng mua hàng Trung Quốc một điểm đến',
      title: 'Explore China',
      titleHighlight: 'Kết nối Cơ hội Toàn cầu',
      subtitle: 'Từ tìm kiếm sản phẩm đến logistics xuyên biên giới, chúng tôi cung cấp giải pháp toàn diện. Kiểm tra chất lượng, kho bãi, hải quan, biên dịch — bạn chỉ cần một đối tác.',
      cta1: 'Duyệt sản phẩm',
      cta2: 'Tìm hiểu thêm',
      stats: {
        products: 'Sản phẩm chất lượng',
        countries: 'Quốc gia phục vụ',
        years: 'Năm kinh nghiệm',
        satisfaction: 'Tỷ lệ hài lòng'
      }
    },
    services: {
      sectionTitle: 'Dịch vụ Toàn diện Một điểm đến',
      sectionSubtitle: 'Từ nguồn hàng đến giao tận nơi, chúng tôi bao phủ mọi khâu trong thương mại xuyên biên giới',
      items: [
        {
          title: 'Cung cấp sản phẩm',
          desc: 'Chọn lọc kỹ lưỡng các sản phẩm chế tạo chất lượng cao từ Trung Quốc, bao gồm điện tử, máy móc, dệt may, gia dụng và nhiều hơn nữa.'
        },
        {
          title: 'Kiểm tra chất lượng',
          desc: 'Đội ngũ QC chuyên nghiệp cung cấp kiểm tra đầu vào, trong quá trình và cuối cùng để đảm bảo mọi sản phẩm đạt tiêu chuẩn quốc tế.'
        },
        {
          title: 'Quản lý kho bãi',
          desc: 'Chúng tôi vận hành các trung tâm kho bãi thông minh tại các thành phố thương mại lớn như Quảng Châu, Thâm Quyến, Nghĩ Nhĩ với tổng diện tích hơn 50.000 m². Hệ thống kho sử dụng phần mềm WMS tiên tiến để quản lý toàn quy trình số hóa bao gồm nhập kho, lưu trữ, phân loại, đóng gói, dán nhãn. Chúng tôi cung cấp dịch vụ kho mini 1-50㎡, kho mini 51-100㎡, kho lớn 100-1000㎡, cho thuê ngắn hạn và dài hạn. Chúng tôi cũng cung cấp dịch vụ kho lạnh chuỗi lạnh và dịch vụ nhận hàng, gửi hàng, bốc xếp.'
        },
        {
          title: 'Vận chuyển & Logistics',
          desc: 'Tích hợp các kênh vận chuyển toàn cầu, cung cấp giải pháp vận tải đa phương thức đường biển, hàng không và đường sắt.'
        },
        {
          title: 'Dịch vụ phiên dịch',
          desc: 'Phiên dịch viên chuyên nghiệp đồng hành cùng bạn'
        },
        {
          title: 'Thông quan hải quan',
          desc: 'Nắm rõ chính sách hải quan các nước, cung cấp dịch vụ khai báo, thông quan và lập kế hoạch thuế chuyên nghiệp.'
        },
        {
          title: 'Giấy chứng nhận xuất xứ',
          desc: 'Xử lý các loại giấy chứng nhận xuất xứ (CO, Form A, Form E, v.v.) giúp khách hàng hưởng ưu đãi thuế quan.'
        },
        {
          title: 'Sản xuất theo yêu cầu',
          desc: 'Hỗ trợ dịch vụ OEM/ODM, từ thiết kế mẫu đến sản xuất hàng loạt, đáp ứng nhu cầu cá nhân hóa của bạn.'
        }
      ]
    },
    products: {
      sectionTitle: 'Danh mục Sản phẩm Phổ biến',
      sectionSubtitle: 'Sản phẩm chế tạo chất lượng cao từ Trung Quốc trên nhiều ngành công nghiệp',
      categories: [
        {
          name: 'Điện tử',
          desc: 'Phụ kiện điện thoại, nhà thông minh, điện tử tiêu dùng',
          count: '2,800+',
          image: '/images/category-electronics.jpg',
          hotProducts: [
            { name: 'Sạc nhanh đa cổng GaN', desc: '4 cổng Type-C sạc nhanh nhiều thiết bị' },
            { name: 'Pin sạc dự phòng 10000mAh', desc: 'PD22.5W, màn hình LED, thiết kế mỏng nhẹ' },
            { name: 'Tai nghe không dây M52', desc: 'Chất lượng HD, thiết kế cho ngủ nghiêng' },
            { name: 'Máy chiếu thông minh 4K', desc: 'Độ sáng cao, chiếu điện thoại' }
          ]
        },
        {
          name: 'Máy móc',
          desc: 'Thiết bị công nghiệp, dụng cụ, tự động hóa',
          count: '1,500+',
          image: '/images/category-machinery.jpg',
          hotProducts: [
            { name: 'Máy cắt laser sợi quang', desc: 'CNC cắt laser kim loại chính xác' },
            { name: 'Bộ dụng cụ điện không chổi', desc: '220V công nghiệp, hỗ trợ OEM' },
            { name: 'Máy đóng gói bán tự động', desc: 'Băng keo thùng cho logistics' },
            { name: 'Máy ép chuyển nhiệt', desc: 'Base 40x60 cho in chuyển nhiệt' }
          ]
        },
        {
          name: 'Dệt may',
          desc: 'Vải, may mặc, gia dụng, thời trang',
          count: '3,200+',
          image: '/images/category-textiles.jpg',
          hotProducts: [
            { name: 'Vải viscose in kỹ thuật số', desc: 'Hoa văn 2025 với co giãn spandex' },
            { name: 'Vải dệt kim tencel cotton linen', desc: 'Đa chất liệu cho mùa hè' },
            { name: 'Áo len lụa cashmere pha', desc: '80% lụa tơ tằm + 18% cashmere' },
            { name: 'Bộ ga giường cotton', desc: 'Bán chạy giá dưới 50 NDT' }
          ]
        },
        {
          name: 'Đồ gia dụng',
          desc: 'Đồ bếp, phòng tắm, nội thất, trang trí',
          count: '2,100+',
          image: '/images/category-home.jpg',
          hotProducts: [
            { name: 'Thiết bị nhà thông minh', desc: 'IoT điều khiển từ xa qua APP' },
            { name: 'Hộp lưu trữ bếp', desc: 'Tỷ lệ mua lại cao, bán chạy' },
            { name: 'Gối massage cổ điện', desc: 'Hình U sưởi ấm cho du lịch' },
            { name: 'Gỗ tự nhiên phong cách mới', desc: 'Thiết kế tối giản cho thị trường ĐNA' }
          ]
        },
        {
          name: 'Phụ tùng ô tô',
          desc: 'Linh kiện ô tô, phụ kiện xe máy',
          count: '980+',
          image: '/images/category-auto.jpg',
          hotProducts: [
            { name: 'Module trạm sạc xe điện', desc: 'Chịu nhiệt cao, tăng trưởng 200% ở Trung Đông' },
            { name: 'Máy chẩn đoán OBD thông minh', desc: 'Quét toàn bộ hệ thống, lợi nhuận 50%' },
            { name: 'Mâm xe hợp kim magie', desc: 'Doanh số eBay tăng 10 lần' },
            { name: 'Phụ tùng sợi carbon', desc: 'Thị trường toàn cầu trên 52 tỷ USD' }
          ]
        },
        {
          name: 'Vật liệu xây dựng',
          desc: 'Vật liệu xây dựng, kim khí, phụ kiện',
          count: '1,800+',
          image: '/images/category-building.jpg',
          hotProducts: [
            { name: 'Khóa cửa thông minh', desc: 'Vân tay/mật mã/thẻ/APP, tăng trưởng 30%' },
            { name: 'Bộ phụ kiện nhà bếp', desc: 'Nano coating, kháng khuẩn' },
            { name: 'Phụ kiện lắp trạm sạc', desc: 'Connector chống nước, bulong mạ kẽm' },
            { name: 'Phụ kiện cửa sổ modular', desc: 'Thiết kế tối giản cho xuất khẩu' }
          ]
        }
      ],
      viewAll: 'Xem tất cả sản phẩm'
    },
    whyUs: {
      sectionTitle: 'Tại sao chọn Explore China',
      sectionSubtitle: 'Chúng tôi không chỉ là nhà cung cấp — chúng tôi là đối tác đáng tin cậy lâu dài của bạn',
      items: [
        {
          title: 'Trực tiếp từ nhà máy',
          desc: 'Kết nối trực tiếp với nhà máy Trung Quốc, loại bỏ trung gian để có giá cạnh tranh nhất.',
          icon: 'factory'
        },
        {
          title: 'Đảm bảo chất lượng',
          desc: 'Hệ thống đánh giá nhà cung cấp nghiêm ngặt và QC toàn quy trình đảm bảo mọi sản phẩm đạt chuẩn quốc tế.',
          icon: 'shield'
        },
        {
          title: 'Logistics hiệu quả',
          desc: 'Tích hợp nguồn lực logistics toàn cầu với nhiều lựa chọn vận chuyển và thời gian giao hàng kiểm soát được.',
          icon: 'truck'
        },
        {
          title: 'Đội ngũ chuyên gia',
          desc: 'Chuyên gia thương mại quốc tế giàu kinh nghiệm cung cấp dịch vụ từ đầu đến cuối.',
          icon: 'users'
        },
        {
          title: 'Dịch vụ đa ngôn ngữ',
          desc: 'Hỗ trợ Trung, Anh, Việt, Tây Ban Nha, Ý — giao tiếp không rào cản.',
          icon: 'languages'
        },
        {
          title: 'Hỗ trợ sau bán hàng',
          desc: 'Hệ thống dịch vụ sau bán hàng toàn diện với phản hồi nhanh chóng.',
          icon: 'headphones'
        }
      ]
    },
    cta: {
      title: 'Sẵn sàng bắt đầu hành trình mua hàng Trung Quốc?',
      subtitle: 'Dù bạn là nhà bán lẻ nhỏ hay nhà bán buôn lớn, chúng tôi đều có giải pháp phù hợp.',
      btn1: 'Liên hệ ngay',
      btn2: 'Tải danh mục sản phẩm'
    },
    about: {
      sectionTitle: 'Về Explore China',
      sectionSubtitle: 'Gốc rễ tại Trung Quốc, Phục vụ toàn cầu',
      p1: 'Explore China là nền tảng dịch vụ thương mại xuyên biên giới toàn diện có trụ sở tại Quảng Châu, Trung Quốc. Tận dụng năng lực sản xuất mạnh mẽ của Trung Quốc, chúng tôi cam kết cung cấp sản phẩm chất lượng cao và dịch vụ thương mại một điểm đến.',
      p2: 'Đội ngũ của chúng tôi gồm các chuyên gia thương mại quốc tế giàu kinh nghiệm, thành thạo nhiều ngôn ngữ và am hiểu quy định thương mại và chính sách hải quan trên toàn thế giới.',
      p3: 'Trong nhiều năm, chúng tôi đã phục vụ thành công hàng ngàn khách hàng từ Đông Nam Á, Châu Âu, Nam Mỹ và Châu Phi.',
      values: [
        {
          title: 'Chính trực',
          desc: 'Xây dựng quan hệ đối tác đáng tin cậy dựa trên sự trung thực'
        },
        {
          title: 'Chuyên nghiệp',
          desc: 'Cung cấp dịch vụ chất lượng cao với chuyên môn vững vàng'
        },
        {
          title: 'Hiệu quả',
          desc: 'Tạo giá trị thương mại tối đa thông qua thực thi hiệu quả'
        },
        {
          title: 'Đổi mới',
          desc: 'Liên tục tối ưu hóa quy trình và trải nghiệm với tư duy đổi mới'
        }
      ]
    },
    contact: {
      sectionTitle: 'Liên hệ chúng tôi',
      sectionSubtitle: 'Chúng tôi luôn sẵn sàng giúp đỡ bạn',
      modalSubtitle: 'Vui lòng chọn phương thức liên hệ bạn ưu tiên',
      info: {
        address: 'Zhujiang New Town, Quận Thiên Hà, Quảng Châu, Trung Quốc',
        email: 'gwt1502@163.com / yuchouchou11@163.com',
        phone: '+86 139 2365 8327',
        whatsapp: '+86 13923658328',
        hours: 'Thứ Hai - Thứ Sáu 9:00 - 18:00 (GMT+8)'
      },
      form: {
        name: 'Họ và tên',
        email: 'Địa chỉ email',
        phone: 'Số điện thoại',
        company: 'Tên công ty',
        message: 'Mô tả yêu cầu của bạn...',
        submit: 'Gửi tin nhắn',
        success: 'Tin nhắn đã gửi! Chúng tôi sẽ phản hồi sớm nhất!'
      }
    },
    footer: {
      desc: 'Nền tảng mua hàng Trung Quốc một điểm đến, cung cấp sản phẩm chất lượng và dịch vụ thương mại toàn diện.',
      quickLinks: 'Liên kết nhanh',
      services: 'Dịch vụ',
      contactUs: 'Liên hệ',
      copyright: '© 2026 Explore China. Bảo lưu mọi quyền.',
      privacy: 'Chính sách bảo mật',
      terms: 'Điều khoản dịch vụ'
    },
    page: {
      backToHome: 'Về trang chủ',
      learnMore: 'Tìm hiểu thêm',
      ourFeatures: 'Ưu điểm của chúng tôi',
      ourProcess: 'Quy trình dịch vụ',
      relatedServices: 'Dịch vụ liên quan',
      relatedProducts: 'Sản phẩm liên quan',
      viewAll: 'Xem tất cả',
      sendInquiry: 'Gửi yêu cầu báo giá',
      hotProducts: 'Sản phẩm hot',
      hotProductsDesc: 'Sản phẩm bán chạy được chọn lọc, đảm bảo chất lượng, giao hàng toàn cầu',
      clientPromise: 'Cam kết của chúng tôi',
      promiseQuality: 'Cam kết chất lượng',
      promiseQualityDesc: 'Tất cả sản phẩm đều qua kiểm tra chất lượng nghiêm ngặt, hoàn tiền nếu không đạt chuẩn',
      promiseDelivery: 'Cam kết giao hàng',
      promiseDeliveryDesc: 'Cam kết giao hàng đúng hạn, bồi thường theo ngày',
      promiseService: 'Cam kết dịch vụ',
      promiseServiceDesc: 'Hỗ trợ trực tuyến 24/7, phản hồi mọi nhu cầu của bạn',
      promisePartner: 'Cam kết đối tác',
      promisePartnerDesc: 'Không chỉ là nhà cung cấp, mà còn là đối tác thương mại tin cậy lâu dài',
      cooperativeSuppliers: 'Nhà cung cấp',
      qualityRate: 'Tỷ lệ đạt chuẩn',
      responseTime: 'Thời gian phản hồi',
      exportCountries: 'Quốc gia xuất khẩu',
      qualityAssured: 'Đảm bảo chất lượng',
      qualityAssuredDesc: 'Kiểm soát chất lượng toàn quy trình, chứng nhận ISO',
      globalShipping: 'Vận chuyển toàn cầu',
      globalShippingDesc: 'Vận tải đa phương thức: biển, bộ và hàng không',
      fastDelivery: 'Giao hàng nhanh',
      fastDeliveryDesc: 'Giao hàng nhanh 15-30 ngày',
      exportExperience: 'Kinh nghiệm xuất khẩu',
      exportExperienceDesc: 'Kinh nghiệm xuất khẩu 80+ quốc gia',
    },
    serviceDetail: [
      {
        title: 'Cung cấp sản phẩm',
        subtitle: 'Sản phẩm chất lượng cao từ Trung Quốc, cung cấp trực tiếp từ nguồn',
        description: 'Dịch vụ cung cấp sản phẩm của chúng tôi bao phủ sáu danh mục cốt lõi bao gồm điện tử, máy móc, dệt may, gia dụng, phụ tùng ô tô và vật liệu xây dựng. Chúng tôi đã thiết lập quan hệ đối tác với hơn 5.000 nhà máy chất lượng cao.',
        features: [
          {
            title: 'Cung cấp trực tiếp',
            desc: 'Kết nối trực tiếp với nhà máy chất lượng cao Trung Quốc, loại bỏ chênh lệch giá trung gian.'
          },
          {
            title: 'Danh mục đa dạng',
            desc: 'Bao phủ điện tử, máy móc, dệt may, gia dụng, phụ tùng ô tô và vật liệu xây dựng.'
          },
          {
            title: 'Thu mua linh hoạt',
            desc: 'Hỗ trợ đơn hàng thử nghiệm nhỏ và mua số lượng lớn cho mọi quy mô.'
          },
          {
            title: 'Đảm bảo chất lượng',
            desc: 'Hệ thống kiểm định nhà cung cấp nghiêm ngặt với kiểm tra thực tế.'
          }
        ],
        process: [
          {
            title: 'Phân tích nhu cầu',
            desc: 'Hiểu sâu nhu cầu sản phẩm, thông số kỹ thuật, ngân sách và thời gian giao hàng.'
          },
          {
            title: 'Khớp nối nhà máy',
            desc: 'Khớp nối chính xác nhà cung cấp phù hợp nhất với khảo sát thực tế.'
          },
          {
            title: 'Xác nhận mẫu',
            desc: 'Phối hợp nhà máy cung cấp mẫu, đội ngũ QC kiểm tra mẫu.'
          },
          {
            title: 'Sản xuất hàng loạt',
            desc: 'Theo dõi tiến độ sản xuất toàn quy trình sau khi xác nhận đơn hàng.'
          }
        ]
      },
      {
        title: 'Kiểm tra chất lượng',
        subtitle: 'Kiểm soát chất lượng chuyên nghiệp toàn quy trình',
        description: 'Dịch vụ kiểm tra chất lượng bao phủ toàn bộ quy trình mua hàng với IQC, IPQC và OQC. Đội ngũ QC am hiểu các tiêu chuẩn quốc tế CE, FCC, RoHS, UL.',
        features: [
          {
            title: 'QC toàn quy trình',
            desc: 'Kiểm soát chất lượng từ đầu vào, trong quá trình đến xuất xưởng.'
          },
          {
            title: 'Tiêu chuẩn quốc tế',
            desc: 'Am hiểu CE, FCC, RoHS, UL và các tiêu chuẩn quốc tế khác.'
          },
          {
            title: 'Báo cáo chuyên nghiệp',
            desc: 'Báo cáo QC chi tiết kèm ảnh, dữ liệu và đề xuất cải tiến.'
          },
          {
            title: 'Đối tác bên thứ ba',
            desc: 'Hợp tác với SGS, TUV, BV và các tổ chức kiểm định quốc tế.'
          }
        ],
        process: [
          {
            title: 'Lập kế hoạch kiểm tra',
            desc: 'Phát triển tiêu chuẩn kiểm tra và phương án lấy mẫu (AQL).'
          },
          {
            title: 'Kiểm tra tại hiện trường',
            desc: 'Kỹ sư QC đến nhà máy kiểm tra toàn diện theo kế hoạch.'
          },
          {
            title: 'Lập báo cáo',
            desc: 'Báo cáo QC chi tiết trong vòng 24 giờ.'
          },
          {
            title: 'Theo dõi khắc phục',
            desc: 'Đề xuất cải thiện và theo dõi biện pháp khắc phục.'
          }
        ]
      },
      {
        title: 'Quản lý kho bãi',
        subtitle: 'Kho bãi thông minh hiện đại, an toàn và hiệu quả',
        description: 'Chúng tôi vận hành các trung tâm kho bãi thông minh tại Quảng Châu, Thâm Quyến, Nghĩa Ô với tổng diện tích vượt 50.000 mét vuông.',
        features: [
          {
            title: 'Quản lý thông minh',
            desc: 'Hệ thống WMS tiên tiến cho phép theo dõi tồn kho thời gian thực.'
          },
          {
            title: 'Dịch vụ một điểm đến',
            desc: 'Nhận hàng, phân loại, đóng gói, dán nhãn và tái đóng gói.'
          },
          {
            title: 'An toàn đảm bảo',
            desc: 'Giám sát an ninh 24/7, hệ thống phòng cháy, kiểm soát nhiệt độ.'
          },
          {
            title: 'Giá linh hoạt',
            desc: 'Nhiều phương thức tính giá linh hoạt theo thể tích, số lượng hoặc thời gian.'
          }
        ],
        process: [
          {
            title: 'Nhận và đăng ký',
            desc: 'Kiểm đếm số lượng, kiểm tra bao bì, nhập hệ thống WMS.'
          },
          {
            title: 'Quản lý tồn kho',
            desc: 'Kiểm kê định kỳ, theo dõi trạng thái, báo cáo tồn kho.'
          },
          {
            title: 'Xử lý đơn hàng',
            desc: 'Phân loại, đóng gói, dán nhãn theo yêu cầu khách hàng.'
          },
          {
            title: 'Xuất kho',
            desc: 'Xác nhận thông tin xuất kho, sắp xếp logistics.'
          }
        ]
      },
      {
        title: 'Vận chuyển & Logistics',
        subtitle: 'Logistics toàn cầu với thời gian vận chuyển kiểm soát được',
        description: 'Chúng tôi hợp tác với DHL, FedEx, UPS, TNT và các hãng tàu lớn để cung cấp vận tải đường biển, hàng không, đường sắt và vận chuyển nhanh.',
        features: [
          {
            title: 'Vận tải đa phương thức',
            desc: 'Tích hợp đường biển, hàng không, đường sắt và vận chuyển nhanh.'
          },
          {
            title: 'Theo dõi toàn quy trình',
            desc: 'Theo dõi logistics thời gian thực.'
          },
          {
            title: 'Giá ưu đãi',
            desc: 'Đối tác lâu dài với các công ty logistics lớn.'
          },
          {
            title: 'Dịch vụ tận nơi',
            desc: 'Logistics từ cửa đến cửa từ nhà máy đến kho khách hàng.'
          }
        ],
        process: [
          {
            title: 'Thiết kế giải pháp',
            desc: 'Phương án vận chuyển tối ưu dựa trên loại hàng và điểm đến.'
          },
          {
            title: 'Đặt chỗ',
            desc: 'Đặt chỗ với hãng vận tải, sắp xếp lấy hàng và khai báo hải quan.'
          },
          {
            title: 'Giám sát vận chuyển',
            desc: 'Theo dõi trạng thái vận chuyển toàn quy trình.'
          },
          {
            title: 'Xác nhận giao hàng',
            desc: 'Hỗ trợ thông quan và giao hàng tại điểm đến.'
          }
        ]
      },
      {
        title: 'Dịch vụ phiên dịch陪同',
        subtitle: 'Phiên dịch viên chuyên nghiệp đồng hành cùng bạn',
        description: 'Chúng tôi kết nối bạn với các phiên dịch viên chuyên nghiệp cho các chuyến tham quan nhà máy, đàm phán thương mại, hội chợ thương mại và kiểm tra chất lượng. Phiên dịch viên thành thạo tiếng Trung và ngôn ngữ mục tiêu của bạn.',
        features: [
          {
            title: 'Đồng hành toàn quá trình',
            desc: 'Từ đón sân bay đến tiễn sân bay, phiên dịch viên đồng hành cùng bạn trong mọi hoạt động.'
          },
          {
            title: 'Chuyên ngành kinh nghiệm',
            desc: 'Phiên dịch viên có nền tảng thương mại quốc tế, am hiểu thuật ngữ ngành.'
          },
          {
            title: 'Linh hoạt dịch vụ',
            desc: 'Gói dịch vụ theo ngày, tuần hoặc dự án phù hợp với lịch trình khác nhau.'
          },
          {
            title: 'Giá minh bạch',
            desc: 'Báo giá rõ ràng, không phí ẩn, bao gồm chi phí đi lại của phiên dịch viên.'
          }
        ],
        process: [
          {
            title: 'Trao đổi nhu cầu',
            desc: 'Hiểu lịch trình, nhu cầu ngôn ngữ, lĩnh vực và thời gian của bạn.'
          },
          {
            title: 'Phối hợp phiên dịch',
            desc: 'Kết nối phiên dịch viên phù hợp nhất và xác nhận chi tiết dịch vụ.'
          },
          {
            title: 'Đồng hành tại chỗ',
            desc: 'Phiên dịch và hỗ trợ giao tiếp chuyên nghiệp trong suốt chuyến đi.'
          },
          {
            title: 'Phản hồi',
            desc: 'Thu thập phản hồi sau dịch vụ để cải thiện chất lượng liên tục.'
          }
        ]
      },
      {
        title: 'Thông quan hải quan',
        subtitle: 'Am hiểu chính sách hải quan toàn cầu',
        description: 'Đội ngũ thông quan có kinh nghiệm phong phú với chính sách hải quan và thuế quan.',
        features: [
          {
            title: 'Am hiểu chính sách',
            desc: 'Nắm rõ chính sách hải quan và thuế quan.'
          },
          {
            title: 'Thông quan nhanh',
            desc: 'Đội ngũ chuyên nghiệp và hệ thống khai báo điện tử.'
          },
          {
            title: 'Lập kế hoạch thuế',
            desc: 'Sử dụng hiệp định thương mại tự do để giảm thuế.'
          },
          {
            title: 'Đảm bảo tuân thủ',
            desc: 'Chứng từ đầy đủ và hợp lệ.'
          }
        ],
        process: [
          {
            title: 'Kiểm tra chứng từ',
            desc: 'Xem xét hóa đơn, phiếu đóng gói, hợp đồng.'
          },
          {
            title: 'Khai báo',
            desc: 'Khai báo điện tử và xử lý thuế.'
          },
          {
            title: 'Phối hợp kiểm tra',
            desc: 'Phối hợp kiểm tra hải quan.'
          },
          {
            title: 'Phóng hàng',
            desc: 'Sắp xếp lấy hàng sau khi hải quan phóng hàng.'
          }
        ]
      },
      {
        title: 'Giấy chứng nhận xuất xứ',
        subtitle: 'Xử lý chứng nhận xuất xứ cho ưu đãi thuế quan',
        description: 'Chúng tôi xử lý các loại giấy chứng nhận xuất xứ bao gồm CO, Form A, Form E, Form P, Form F.',
        features: [
          {
            title: 'Đa dạng loại',
            desc: 'CO, Form A, Form E, Form P, Form F và các loại khác.'
          },
          {
            title: 'Cấp nhanh',
            desc: 'CO cấp trong ngày, Form trong 1-3 ngày làm việc.'
          },
          {
            title: 'Ưu đãi thuế',
            desc: 'Giúp tận dụng hiệp định thương mại tự do.'
          },
          {
            title: 'Hướng dẫn',
            desc: 'Hướng dẫn chọn loại chứng nhận và điền form.'
          }
        ],
        process: [
          {
            title: 'Đánh giá',
            desc: 'Đánh giá loại phù hợp nhất.'
          },
          {
            title: 'Chuẩn bị',
            desc: 'Hướng dẫn chuẩn bị tài liệu.'
          },
          {
            title: 'Xử lý',
            desc: 'Nộp hồ sơ và theo dõi tiến độ.'
          },
          {
            title: 'Giao chứng nhận',
            desc: 'Giao ngay khi được phê duyệt.'
          }
        ]
      },
      {
        title: 'Sản xuất theo yêu cầu',
        subtitle: 'OEM/ODM từ thiết kế đến sản xuất',
        description: 'Chúng tôi cung cấp dịch vụ OEM và ODM chuyên nghiệp để giúp khách hàng xây dựng thương hiệu riêng.',
        features: [
          {
            title: 'Tùy chỉnh OEM',
            desc: 'Sản xuất theo mẫu hoặc bản vẽ với tùy chỉnh toàn diện.'
          },
          {
            title: 'Thiết kế ODM',
            desc: 'Giải pháp hoàn chỉnh từ thiết kế đến sản xuất.'
          },
          {
            title: 'Tạo mẫu nhanh',
            desc: 'Mẫu hoàn thành trong 7-15 ngày làm việc.'
          },
          {
            title: 'Bao bì thương hiệu',
            desc: 'Thiết kế logo, bao bì và sách hướng dẫn.'
          }
        ],
        process: [
          {
            title: 'Thảo luận',
            desc: 'Hiểu chi tiết nhu cầu tùy chỉnh.'
          },
          {
            title: 'Thiết kế',
            desc: 'Thiết kế sản phẩm và tạo mẫu.'
          },
          {
            title: 'Phát triển khuôn',
            desc: 'Phát triển khuôn sau khi xác nhận mẫu.'
          },
          {
            title: 'Sản xuất',
            desc: 'Sản xuất hàng loạt với QC toàn quy trình.'
          }
        ]
      }
    ],
    productDetail: [
      {
        title: 'Điện tử',
        subtitle: 'Sản xuất điện tử tiêu dùng Trung Quốc — Chất lượng và Đổi mới',
        description: 'Trung Quốc là cơ sở sản xuất điện tử lớn nhất thế giới. Danh mục bao phủ phụ kiện điện thoại, thiết bị nhà thông minh, điện tử tiêu dùng và phụ kiện máy tính.',
        subcategories: [
          {
            name: 'Phụ kiện điện thoại',
            desc: 'Ốp điện thoại, sạc, cáp, tai nghe không dây, kính bảo vệ',
            count: '1,200+'
          },
          {
            name: 'Nhà thông minh',
            desc: 'Đèn thông minh, ổ cắm, camera, ổ khóa thông minh',
            count: '680+'
          },
          {
            name: 'Điện tử tiêu dùng',
            desc: 'Loa Bluetooth, máy tính bảng, đồng hồ thông minh',
            count: '520+'
          },
          {
            name: 'Phụ kiện máy tính',
            desc: 'Bàn phím, chuột, màn hình, hub USB',
            count: '400+'
          }
        ]
      },
      {
        title: 'Máy móc',
        subtitle: 'Thiết bị công nghiệp với hiệu suất đáng tin cậy',
        description: 'Sản xuất máy móc Trung Quốc chiếm vị trí quan trọng trên toàn cầu. Nhà cung cấp đối tác là những doanh nghiệp dẫn đầu ngành.',
        subcategories: [
          {
            name: 'Thiết bị công nghiệp',
            desc: 'Máy CNC, máy cắt laser, máy ép phun',
            count: '580+'
          },
          {
            name: 'Dụng cụ kim loại',
            desc: 'Dụng cụ điện, thủ công, khí nén',
            count: '420+'
          },
          {
            name: 'Tự động hóa',
            desc: 'PLC, servo, cảm biến, robot công nghiệp',
            count: '280+'
          },
          {
            name: 'Máy móc xây dựng',
            desc: 'Phụ tùng xúc, cần cẩu, máy bê tông',
            count: '220+'
          }
        ]
      },
      {
        title: 'Dệt may',
        subtitle: 'Cơ sở sản xuất dệt may lớn nhất thế giới',
        description: 'Trung Quốc là quốc gia sản xuất và xuất khẩu dệt may lớn nhất thế giới, bao phủ toàn bộ chuỗi ngành.',
        subcategories: [
          {
            name: 'Vải',
            desc: 'Cotton, polyester, lụa, vải dệt kim',
            count: '960+'
          },
          {
            name: 'May mặc',
            desc: 'Thời trang nam, nữ, trẻ em, thể thao',
            count: '1,100+'
          },
          {
            name: 'Gia dụng dệt',
            desc: 'Đồ giường, rèm, khăn, thảm',
            count: '680+'
          },
          {
            name: 'Phụ kiện thời trang',
            desc: 'Mũ, khăn, găng tay, túi xách',
            count: '460+'
          }
        ]
      },
      {
        title: 'Đồ gia dụng',
        subtitle: 'Sản phẩm gia dụng đa dạng nâng cao chất lượng cuộc sống',
        description: 'Sản xuất đồ gia dụng Trung Quốc có chuỗi ngành hoàn chỉnh với năng lực thiết kế mạnh mẽ.',
        subcategories: [
          {
            name: 'Đồ bếp',
            desc: 'Nồi, dao, đồ ăn, hộp đựng',
            count: '720+'
          },
          {
            name: 'Phòng tắm',
            desc: 'Vòi sen, vòi nước, tủ phòng tắm',
            count: '480+'
          },
          {
            name: 'Nội thất',
            desc: 'Phòng khách, phòng ngủ, văn phòng',
            count: '560+'
          },
          {
            name: 'Trang trí',
            desc: 'Tranh, bình hoa, nến, đèn',
            count: '340+'
          }
        ]
      },
      {
        title: 'Phụ tùng ô tô',
        subtitle: 'Phụ tùng ô tô chuyên nghiệp đạt chuẩn quốc tế',
        description: 'Sản xuất phụ tùng ô tô Trung Quốc phát triển nhanh chóng. Tất cả sản phẩm đều được chứng nhận IATF 16949.',
        subcategories: [
          {
            name: 'Linh kiện động cơ',
            desc: 'Piston, bộ lọc, bugi, dây curoa',
            count: '320+'
          },
          {
            name: 'Phụ tùng khung gầm',
            desc: 'Lốp phanh, giảm xóc, treo, mâm',
            count: '260+'
          },
          {
            name: 'Phụ tùng thân xe',
            desc: 'Cản, đèn, gương, gạt nước',
            count: '240+'
          },
          {
            name: 'Điện tử',
            desc: 'Sạc xe, camera hành trình, GPS',
            count: '160+'
          }
        ]
      },
      {
        title: 'Vật liệu xây dựng',
        subtitle: 'Vật liệu xây dựng và kim khí chất lượng',
        description: 'Trung Quốc là quốc gia sản xuất vật liệu xây dựng lớn nhất thế giới.',
        subcategories: [
          {
            name: 'Vật liệu xây dựng',
            desc: 'Xi măng, gạch, thép, kính',
            count: '520+'
          },
          {
            name: 'Vật liệu trang trí',
            desc: 'Sàn gỗ, giấy dán tường, sơn',
            count: '480+'
          },
          {
            name: 'Phụ kiện kim khí',
            desc: 'Ổ khóa, bản lề, ốc vít',
            count: '560+'
          },
          {
            name: 'Kim khí phòng tắm',
            desc: 'Vòi nước, giá đỡ, giá khăn',
            count: '240+'
          }
        ]
      }
    ],
    whyUsDetail: {
      title: 'Tại sao chọn Explore China',
      subtitle: 'Sáu ưu điểm cốt lõi giúp mua hàng xuyên biên giới tiết kiệm thời gian và chi phí',
      items: [
        {
          title: 'Trực tiếp từ nguồn, giá tốt nhất',
          desc: 'Kết nối với hơn 5.000 nhà máy chất lượng cao. Khách hàng tiết kiệm trung bình 15%-30%.',
          features: [
            'Kết nối trực tiếp nhà máy',
            'Hơn 5.000 nguồn nhà máy',
            'Tiết kiệm 15%-30% chi phí'
          ]
        },
        {
          title: 'QC toàn quy trình',
          desc: 'Hệ thống kiểm soát chất lượng hoàn chỉnh với SGS, TUV.',
          features: [
            'QC IQC/IPQC/OQC toàn quy trình',
            'Hợp tác SGS/TUV/BV',
            'Chứng nhận CE/FCC/RoHS'
          ]
        },
        {
          title: 'Dịch vụ một điểm đến',
          desc: 'Dịch vụ toàn diện từ tìm kiếm sản phẩm đến thông quan.',
          features: [
            'Tám dịch vụ cốt lõi',
            'Một cửa sổ cho mọi yêu cầu',
            'Quản lý từ đầu đến cuối'
          ]
        },
        {
          title: 'Đội ngũ đa ngôn ngữ',
          desc: 'Thành thạo Trung, Anh, Việt, Tây Ban Nha, Ý.',
          features: [
            'Năm ngôn ngữ kinh doanh',
            'Biên dịch viên chuyên nghiệp',
            'Thông dịch + dịch thuật'
          ]
        },
        {
          title: 'Tùy chỉnh linh hoạt',
          desc: 'Dịch vụ OEM/ODM từ thiết kế đến sản xuất hàng loạt.',
          features: [
            'Hỗ trợ OEM/ODM',
            'Tạo mẫu 7-15 ngày',
            'Logo + bao bì thương hiệu'
          ]
        },
        {
          title: 'Bảo đảm sau bán hàng',
          desc: 'Hệ thống dịch vụ sau bán hàng với hỗ trợ 7x24.',
          features: [
            'Hỗ trợ 7x24',
            'Phản hồi nhanh',
            'Cơ chế đổi trả'
          ]
        }
      ]
    }
  },
  es: {
    nav: {
      home: 'Inicio',
      products: 'Productos',
      services: 'Servicios',
      about: 'Nosotros',
      contact: 'Contacto',
      getQuote: 'Solicitar Cotización'
    },
    hero: {
      badge: 'Plataforma Integral de Compras en China',
      title: 'Explore China',
      titleHighlight: 'Conecta con Oportunidades Globales',
      subtitle: 'Desde la búsqueda de productos hasta la logística transfronteriza, ofrecemos soluciones integrales. Inspección de calidad, almacenamiento, aduanas, traducción — solo necesitas un socio.',
      cta1: 'Ver Productos',
      cta2: 'Más Información',
      stats: {
        products: 'Productos de Calidad',
        countries: 'Países Atendidos',
        years: 'Años de Experiencia',
        satisfaction: 'Tasa de Satisfacción'
      }
    },
    services: {
      sectionTitle: 'Servicios Integrales de Cadena Completa',
      sectionSubtitle: 'Desde el origen hasta la entrega, cubrimos cada paso del comercio transfronterizo',
      items: [
        {
          title: 'Suministro de Productos',
          desc: 'Selección cuidadosa de productos manufacturados chinos de alta calidad en electrónica, maquinaria, textiles y más.'
        },
        {
          title: 'Inspección de Calidad',
          desc: 'Equipo profesional de QC con inspección de entrada, proceso y salida para garantizar estándares internacionales.'
        },
        {
          title: 'Gestión de Almacenes',
          desc: 'Operamos centros de almacenamiento inteligentes modernos en las principales ciudades comerciales como Guangzhou, Shenzhen, Yiwu, con una superficie total superior a 50,000 metros cuadrados. Nuestro sistema de almacenamiento utiliza software WMS avanzado para lograr la gestión digital de todo el proceso, incluyendo recepción, almacenamiento, clasificación, embalaje y etiquetado. Ofrecemos almacenamiento mini de 1-50㎡, mini almacenes de 51-100㎡, almacenes grandes de 100-1000㎡, alquiler a corto y largo plazo. También ofrecemos almacenamiento en cadena de frío y servicios de recepción, envío y carga.'
        },
        {
          title: 'Express y Logística',
          desc: 'Canales globales integrados con soluciones multimodales de transporte marítimo, aéreo y ferroviario.'
        },
        {
          title: 'Servicio de Intérprete',
          desc: 'Intérpretes profesionales para comunicación fluida'
        },
        {
          title: 'Despacho Aduanero',
          desc: 'Conocimiento profundo de políticas aduaneras mundiales para comercio transfronterizo sin complicaciones.'
        },
        {
          title: 'Certificado de Origen',
          desc: 'Gestión de certificados de origen (CO, Form A, Form E, etc.) para aprovechar preferencias arancelarias.'
        },
        {
          title: 'Fabricación Personalizada',
          desc: 'Servicios OEM/ODM desde diseño y prototipado hasta producción en masa.'
        }
      ]
    },
    products: {
      sectionTitle: 'Categorías Populares',
      sectionSubtitle: 'Manufactura china de calidad en múltiples industrias',
      categories: [
        {
          name: 'Electrónica',
          desc: 'Accesorios móviles, hogar inteligente, consumo',
          count: '2,800+',
          image: '/images/category-electronics.jpg',
          hotProducts: [
            { name: 'Cargador Rápido GaN Multi-Puerto', desc: '4 puertos Type-C carga rápida' },
            { name: 'Batería Externa 10000mAh', desc: 'PD22.5W con pantalla LED' },
            { name: 'Auriculares Inalámbricos M52', desc: 'Sonido HD para dormir de lado' },
            { name: 'Proyector Inteligente 4K', desc: 'Alto brillo, espejo de pantalla' }
          ]
        },
        {
          name: 'Maquinaria',
          desc: 'Equipo industrial, herramientas, automatización',
          count: '1,500+',
          image: '/images/category-machinery.jpg',
          hotProducts: [
            { name: 'Máquina de Corte Láser Fibra', desc: 'CNC corte láser metal para fabricación precisa' },
            { name: 'Set Herramientas Eléctricas Sin Escobillas', desc: '220V industrial con soporte OEM' },
            { name: 'Máquina de Empaquetado Semi-Automática', desc: 'Atado de cajas para logística' },
            { name: 'Prensa Térmica Neumática', desc: 'Base 40x60 para transferencia de calor' }
          ]
        },
        {
          name: 'Textiles',
          desc: 'Telas, prendas, hogar, moda',
          count: '3,200+',
          image: '/images/category-textiles.jpg',
          hotProducts: [
            { name: 'Tela Viscosa Estampada Digital', desc: 'Patrones florales 2025 con spandex' },
            { name: 'Tejido Punto Tencel Algodón Lino', desc: 'Multi-material para verano' },
            { name: 'Punto Seda Cáshmere', desc: '80% seda + 18% cáshmere premium' },
            { name: 'Juegos de Ropa de Cama Algodón', desc: 'Más vendidos bajo 50 RMB' }
          ]
        },
        {
          name: 'Hogar y Jardín',
          desc: 'Cocina, baño, muebles, decoración',
          count: '2,100+',
          image: '/images/category-home.jpg',
          hotProducts: [
            { name: 'Dispositivos Hogar Inteligente', desc: 'IoT con control remoto por APP' },
            { name: 'Organizadores de Cocina', desc: 'Alta tasa de recompra' },
            { name: 'Almohada Masaje Cuello Eléctrica', desc: 'Forma U con calefacción' },
            { name: 'Muebles Madera Sólida', desc: 'Diseño minimalista para mercados asiáticos' }
          ]
        },
        {
          name: 'Autopartes',
          desc: 'Repuestos auto, accesorios motos',
          count: '980+',
          image: '/images/category-auto.jpg',
          hotProducts: [
            { name: 'Módulo Estación Carga EV', desc: 'Resistente alta temp, 200% crecimiento' },
            { name: 'Herramienta Diagnóstico OBD', desc: 'Escaneo completo, 50% margen' },
            { name: 'Llantas Aleación Magnesio', desc: 'Ventas eBay crecieron 10x' },
            { name: 'Piezas Modificación Fibra Carbono', desc: 'Mercado global supera $52 mil millones' }
          ]
        },
        {
          name: 'Materiales',
          desc: 'Construcción, ferretería, fittings',
          count: '1,800+',
          image: '/images/category-building.jpg',
          hotProducts: [
            { name: 'Cerradura Inteligente', desc: 'Huella/contraseña/tarjeta/APP, 30% crecimiento' },
            { name: 'Set Grifería Baño Cocina', desc: 'Nano recubrimiento, anti-bacteriano' },
            { name: 'Piezas Instalación Carga EV', desc: 'Conectores impermeables, pernos galvanizados' },
            { name: 'Herrajes Ventanas Modulares', desc: 'Diseño modular minimalista' }
          ]
        }
      ],
      viewAll: 'Ver Todos los Productos'
    },
    whyUs: {
      sectionTitle: '¿Por qué Elegir Explore China?',
      sectionSubtitle: 'No somos solo un proveedor — somos su socio confiable a largo plazo',
      items: [
        {
          title: 'Directo de Fábrica',
          desc: 'Conexión directa con fábricas chinas, eliminando intermediarios para los mejores precios.',
          icon: 'factory'
        },
        {
          title: 'Garantía de Calidad',
          desc: 'Sistema estricto de calificación y QC de proceso completo.',
          icon: 'shield'
        },
        {
          title: 'Logística Eficiente',
          desc: 'Recursos logísticos globales con opciones marítimas, aéreas y express.',
          icon: 'truck'
        },
        {
          title: 'Equipo Experto',
          desc: 'Profesionales experimentados en comercio internacional de principio a fin.',
          icon: 'users'
        },
        {
          title: 'Servicio Multilingüe',
          desc: 'Chino, inglés, vietnamita, español e italiano — comunicación sin barreras.',
          icon: 'languages'
        },
        {
          title: 'Soporte Postventa',
          desc: 'Sistema completo de servicio postventa con respuesta rápida.',
          icon: 'headphones'
        }
      ]
    },
    cta: {
      title: '¿Listo para Comenzar su Viaje de Compras en China?',
      subtitle: 'Ya sea minorista o mayorista, tenemos la solución perfecta para usted.',
      btn1: 'Contáctenos',
      btn2: 'Descargar Catálogo'
    },
    about: {
      sectionTitle: 'Sobre Explore China',
      sectionSubtitle: 'Raíces en China, Servicio Global',
      p1: 'Explore China es una plataforma integral de servicios de comercio transfronterizo con sede en Guangzhou, China. Aprovechando la poderosa capacidad manufacturera de China, nos dedicamos a ofrecer productos premium y servicios comerciales integrales.',
      p2: 'Nuestro equipo está formado por profesionales experimentados en comercio internacional, competentes en múltiples idiomas y familiarizados con las regulaciones aduaneras de todo el mundo.',
      p3: 'A lo largo de los años, hemos atendido con éxito a miles de clientes del sudeste asiático, Europa, Sudamérica y África.',
      values: [
        {
          title: 'Integridad',
          desc: 'Construir relaciones de confianza basadas en la honestidad'
        },
        {
          title: 'Profesionalismo',
          desc: 'Servicio de alta calidad con experiencia profesional'
        },
        {
          title: 'Eficiencia',
          desc: 'Crear máximo valor comercial mediante ejecución eficiente'
        },
        {
          title: 'Innovación',
          desc: 'Optimización continua con pensamiento innovador'
        }
      ]
    },
    contact: {
      sectionTitle: 'Contáctenos',
      sectionSubtitle: 'Estamos listos para ayudarle en cualquier momento',
      modalSubtitle: 'Por favor seleccione su método de contacto preferido',
      info: {
        address: 'Zhujiang New Town, Distrito Tianhe, Guangzhou, China',
        email: 'gwt1502@163.com / yuchouchou11@163.com',
        phone: '+86 139 2365 8327',
        whatsapp: '+86 13923658328',
        hours: 'Lunes - Viernes 9:00 - 18:00 (GMT+8)'
      },
      form: {
        name: 'Su Nombre',
        email: 'Correo Electrónico',
        phone: 'Teléfono',
        company: 'Nombre de la Empresa',
        message: 'Describa sus requisitos...',
        submit: 'Enviar Mensaje',
        success: '¡Mensaje enviado! Responderemos lo antes posible.'
      }
    },
    footer: {
      desc: 'Plataforma integral de compras en China con productos premium y servicios comerciales completos.',
      quickLinks: 'Enlaces Rápidos',
      services: 'Servicios',
      contactUs: 'Contacto',
      copyright: '© 2026 Explore China. Todos los derechos reservados.',
      privacy: 'Política de Privacidad',
      terms: 'Términos de Servicio'
    },
    page: {
      backToHome: 'Volver al Inicio',
      learnMore: 'Más Información',
      ourFeatures: 'Nuestras Ventajas',
      ourProcess: 'Nuestro Proceso',
      relatedServices: 'Servicios Relacionados',
      relatedProducts: 'Productos Relacionados',
      viewAll: 'Ver Todo',
      sendInquiry: 'Enviar Consulta',
      hotProducts: 'Productos Populares',
      hotProductsDesc: 'Los más vendidos seleccionados con garantía de calidad, envío mundial',
      clientPromise: 'Nuestra Promesa',
      promiseQuality: 'Promesa de Calidad',
      promiseQualityDesc: 'Todos los productos pasan por control de calidad estricto, reembolso total si no califica',
      promiseDelivery: 'Promesa de Entrega',
      promiseDeliveryDesc: 'Comprometido con entrega a tiempo, compensación por retraso',
      promiseService: 'Promesa de Servicio',
      promiseServiceDesc: 'Soporte en línea 24/7, respondiendo a sus necesidades en cualquier momento',
      promisePartner: 'Promesa de Asociación',
      promisePartnerDesc: 'No solo proveedor, sino su socio comercial confiable a largo plazo',
      cooperativeSuppliers: 'Proveedores Cooperativos',
      qualityRate: 'Tasa de Calidad',
      responseTime: 'Tiempo de Respuesta',
      exportCountries: 'Países de Exportación',
      qualityAssured: 'Calidad Garantizada',
      qualityAssuredDesc: 'Control de calidad de proceso completo, certificación ISO',
      globalShipping: 'Envío Global',
      globalShippingDesc: 'Transporte multimodal: marítimo, terrestre y aéreo',
      fastDelivery: 'Entrega Rápida',
      fastDeliveryDesc: 'Entrega rápida 15-30 días',
      exportExperience: 'Experiencia de Exportación',
      exportExperienceDesc: 'Experiencia de exportación a 80+ países',
    },
    serviceDetail: [
      {
        title: 'Suministro de Productos',
        subtitle: 'Manufactura china premium, directo de la fuente',
        description: 'Nuestro servicio de suministro cubre seis categorías principales con más de 5.000 fábricas premium verificadas en toda China.',
        features: [
          {
            title: 'Directo de la Fuente',
            desc: 'Conexión directa con fábricas chinas premium, eliminando márgenes de intermediarios.'
          },
          {
            title: 'Categorías Completas',
            desc: 'Cobertura de electrónica, maquinaria, textiles, hogar, autopartes y materiales.'
          },
          {
            title: 'Compra Flexible',
            desc: 'Soporte para pedidos de prueba pequeños y compras al por mayor.'
          },
          {
            title: 'Garantía de Calidad',
            desc: 'Sistema estricto de calificación con inspección in situ.'
          }
        ],
        process: [
          {
            title: 'Análisis de Requisitos',
            desc: 'Comprensión profunda de necesidades, especificaciones y presupuesto.'
          },
          {
            title: 'Emparejamiento',
            desc: 'Emparejamiento preciso de proveedores con visitas in situ.'
          },
          {
            title: 'Confirmación de Muestras',
            desc: 'Coordinación de muestras con verificación QC.'
          },
          {
            title: 'Producción en Masa',
            desc: 'Seguimiento completo con inspección de calidad.'
          }
        ]
      },
      {
        title: 'Inspección de Calidad',
        subtitle: 'Control de calidad profesional integral',
        description: 'Servicio de inspección con IQC, IPQC y OQC. Familiaridad con estándares CE, FCC, RoHS, UL.',
        features: [
          {
            title: 'QC Integral',
            desc: 'Control completo en inspección de entrada, proceso y salida.'
          },
          {
            title: 'Estándares Internacionales',
            desc: 'CE, FCC, RoHS, UL y otros estándares.'
          },
          {
            title: 'Informes Profesionales',
            desc: 'Informes detallados con fotos, datos y recomendaciones.'
          },
          {
            title: 'Terceros Certificados',
            desc: 'Asociaciones con SGS, TUV, BV.'
          }
        ],
        process: [
          {
            title: 'Planificación',
            desc: 'Estándares detallados y planes de muestreo (AQL).'
          },
          {
            title: 'Inspección In Situ',
            desc: 'Ingenieros QC visitan fábricas para pruebas integrales.'
          },
          {
            title: 'Generación de Informes',
            desc: 'Informes QC en 24 horas.'
          },
          {
            title: 'Seguimiento',
            desc: 'Recomendaciones y seguimiento de acciones correctivas.'
          }
        ]
      },
      {
        title: 'Gestión de Almacén',
        subtitle: 'Almacenamiento inteligente moderno',
        description: 'Centros de almacenamiento inteligente en Guangzhou, Shenzhen, Yiwu con más de 50.000 metros cuadrados.',
        features: [
          {
            title: 'Gestión Inteligente',
            desc: 'Sistema WMS con monitoreo de inventario en tiempo real.'
          },
          {
            title: 'Servicios Integrales',
            desc: 'Recepción, clasificación, embalaje, etiquetado.'
          },
          {
            title: 'Seguridad',
            desc: 'Vigilancia 24/7, sistemas contra incendios.'
          },
          {
            title: 'Precios Flexibles',
            desc: 'Facturación por volumen, unidades o duración.'
          }
        ],
        process: [
          {
            title: 'Recepción',
            desc: 'Verificación, inspección, entrada al sistema WMS.'
          },
          {
            title: 'Gestión de Inventario',
            desc: 'Auditorías regulares y reportes en tiempo real.'
          },
          {
            title: 'Procesamiento',
            desc: 'Clasificación, embalaje y etiquetado.'
          },
          {
            title: 'Despacho',
            desc: 'Verificación de salida y coordinación de recogida.'
          }
        ]
      },
      {
        title: 'Express y Logística',
        subtitle: 'Logística global con tiempos controlables',
        description: 'Alianzas con DHL, FedEx, UPS, TNT y líneas navieras líderes para transporte marítimo, aéreo, ferroviario y express.',
        features: [
          {
            title: 'Transporte Multimodal',
            desc: 'Opciones marítimas, aéreas, ferroviarias y express.'
          },
          {
            title: 'Seguimiento',
            desc: 'Seguimiento logístico en tiempo real.'
          },
          {
            title: 'Tarifas Competitivas',
            desc: 'Asociaciones a largo plazo para tarifas preferenciales.'
          },
          {
            title: 'Puerta a Puerta',
            desc: 'Logística completa de fábrica a almacén.'
          }
        ],
        process: [
          {
            title: 'Diseño de Solución',
            desc: 'Planes óptimos según tipo de carga y destino.'
          },
          {
            title: 'Reserva',
            desc: 'Reserva con transportistas y coordinación.'
          },
          {
            title: 'Monitoreo',
            desc: 'Monitoreo completo del estado del transporte.'
          },
          {
            title: 'Entrega',
            desc: 'Asistencia aduanera y confirmación de recepción.'
          }
        ]
      },
      {
        title: 'Servicio de Intérprete y Traducción',
        subtitle: 'Intérpretes profesionales para una comunicación fluida',
        description: 'Le conectamos con intérpretes profesionales para visitas a fábricas, negociaciones comerciales, ferias e inspecciones de calidad. Nuestros intérpretes dominan el chino y su idioma objetivo.',
        features: [
          {
            title: 'Acompañamiento Completo',
            desc: 'Desde la recogida en el aeropuerto hasta el despido, intérpretes le acompañan en cada actividad.'
          },
          {
            title: 'Experiencia Industrial',
            desc: 'Intérpretes con experiencia en comercio internacional y terminología especializada.'
          },
          {
            title: 'Planes Flexibles',
            desc: 'Servicios por día, semana o proyecto para diferentes cronogramas de compras.'
          },
          {
            title: 'Precios Transparentes',
            desc: 'Precios claros sin costes ocultos, incluyendo gastos de viaje del intérprete.'
          }
        ],
        process: [
          {
            title: 'Evaluación de Necesidades',
            desc: 'Comprensión de su itinerario, necesidades lingüísticas y cronograma.'
          },
          {
            title: 'Asignación de Intérprete',
            desc: 'Asignación del intérprete más adecuado y confirmación de detalles.'
          },
          {
            title: 'Acompañamiento',
            desc: 'Interpretación y soporte de comunicación profesional durante su viaje.'
          },
          {
            title: 'Retroalimentación',
            desc: 'Recopilación de comentarios para mejora continua de calidad.'
          }
        ]
      },
      {
        title: 'Despacho Aduanero',
        subtitle: 'Conocimiento experto de políticas aduaneras',
        description: 'Equipo con amplia experiencia en políticas arancelarias y requisitos de inspección.',
        features: [
          {
            title: 'Experticia',
            desc: 'Conocimiento profundo de políticas aduaneras.'
          },
          {
            title: 'Despacho Eficiente',
            desc: 'Sistemas electrónicos para procesamiento rápido.'
          },
          {
            title: 'Planificación Fiscal',
            desc: 'Uso de acuerdos de libre comercio.'
          },
          {
            title: 'Cumplimiento',
            desc: 'Documentación completa y conforme.'
          }
        ],
        process: [
          {
            title: 'Revisión Documental',
            desc: 'Revisión de facturas, listas y contratos.'
          },
          {
            title: 'Declaración',
            desc: 'Declaración electrónica y procesamiento de impuestos.'
          },
          {
            title: 'Inspección',
            desc: 'Coordinación con inspecciones aduaneras.'
          },
          {
            title: 'Liberación',
            desc: 'Recogida y transporte post-liberación.'
          }
        ]
      },
      {
        title: 'Certificado de Origen',
        subtitle: 'Gestión de certificados para preferencias arancelarias',
        description: 'Gestión de CO, Form A, Form E, Form P, Form F para reducciones arancelarias.',
        features: [
          {
            title: 'Tipos Completos',
            desc: 'CO, Form A, Form E, Form P, Form F.'
          },
          {
            title: 'Emisión Rápida',
            desc: 'CO el mismo día; Form en 1-3 días.'
          },
          {
            title: 'Beneficios',
            desc: 'Aprovechamiento de acuerdos de libre comercio.'
          },
          {
            title: 'Orientación',
            desc: 'Guía en selección y cumplimentación.'
          }
        ],
        process: [
          {
            title: 'Evaluación',
            desc: 'Evaluación del tipo más adecuado.'
          },
          {
            title: 'Preparación',
            desc: 'Guía en preparación de documentos.'
          },
          {
            title: 'Procesamiento',
            desc: 'Presentación y seguimiento.'
          },
          {
            title: 'Entrega',
            desc: 'Entrega inmediata tras aprobación.'
          }
        ]
      },
      {
        title: 'Fabricación Personalizada',
        subtitle: 'OEM/ODM del diseño a la producción',
        description: 'Servicios profesionales de OEM y ODM para construir marcas propias.',
        features: [
          {
            title: 'OEM',
            desc: 'Fabricación según muestras o planos del cliente.'
          },
          {
            title: 'ODM',
            desc: 'Soluciones completas de diseño a producción.'
          },
          {
            title: 'Prototipado Rápido',
            desc: 'Muestras en 7-15 días hábiles.'
          },
          {
            title: 'Embalaje de Marca',
            desc: 'Diseño de logo, embalaje y manuales.'
          }
        ],
        process: [
          {
            title: 'Discusión',
            desc: 'Comprensión detallada de necesidades.'
          },
          {
            title: 'Diseño',
            desc: 'Diseño y creación de prototipos.'
          },
          {
            title: 'Moldes',
            desc: 'Desarrollo de moldes post-confirmación.'
          },
          {
            title: 'Producción',
            desc: 'Producción en serie con QC completo.'
          }
        ]
      }
    ],
    productDetail: [
      {
        title: 'Electrónica',
        subtitle: 'Manufactura electrónica china — Calidad e Innovación',
        description: 'China es la mayor base de manufactura electrónica del mundo. Nuestra categoría cubre accesorios móviles, hogar inteligente, electrónica de consumo y periféricos.',
        subcategories: [
          {
            name: 'Accesorios Móviles',
            desc: 'Fundas, cargadores, cables, auriculares, protectores',
            count: '1,200+'
          },
          {
            name: 'Hogar Inteligente',
            desc: 'Bombillas, enchufes, cámaras, cerraduras inteligentes',
            count: '680+'
          },
          {
            name: 'Electrónica de Consumo',
            desc: 'Altavoces, tablets, smartwatches, cámaras de acción',
            count: '520+'
          },
          {
            name: 'Periféricos PC',
            desc: 'Teclados, ratones, monitores, hubs USB',
            count: '400+'
          }
        ]
      },
      {
        title: 'Maquinaria',
        subtitle: 'Maquinaria industrial con rendimiento fiable',
        description: 'La manufactura de maquinaria china ocupa una posición global importante. Los proveedores son líderes del sector.',
        subcategories: [
          {
            name: 'Equipo Industrial',
            desc: 'Máquinas CNC, cortadoras láser, inyectoras',
            count: '580+'
          },
          {
            name: 'Herramientas',
            desc: 'Herramientas eléctricas, manuales, neumáticas',
            count: '420+'
          },
          {
            name: 'Automatización',
            desc: 'PLC, servomotores, sensores, robots',
            count: '280+'
          },
          {
            name: 'Maquinaria Construcción',
            desc: 'Piezas de excavadora, grúas, hormigón',
            count: '220+'
          }
        ]
      },
      {
        title: 'Textiles',
        subtitle: 'La mayor base de producción textil del mundo',
        description: 'China es el mayor productor textil del mundo, cubriendo toda la cadena desde telas hasta accesorios de moda.',
        subcategories: [
          {
            name: 'Telas',
            desc: 'Algodón, poliéster, seda, tejidos de punto',
            count: '960+'
          },
          {
            name: 'Prendas',
            desc: 'Moda masculina, femenina, infantil, deporte',
            count: '1,100+'
          },
          {
            name: 'Textiles del Hogar',
            desc: 'Ropa de cama, cortinas, toallas, alfombras',
            count: '680+'
          },
          {
            name: 'Accesorios de Moda',
            desc: 'Sombreros, bufandas, guantes, bolsos',
            count: '460+'
          }
        ]
      },
      {
        title: 'Hogar y Jardín',
        subtitle: 'Productos diversos para el hogar',
        description: 'La manufactura china de artículos para el hogar tiene una cadena completa con fuertes capacidades de diseño.',
        subcategories: [
          {
            name: 'Cocina',
            desc: 'Cubertería, cuchillos, vajilla, organizadores',
            count: '720+'
          },
          {
            name: 'Baño',
            desc: 'Duchas, grifos, muebles, inodoros',
            count: '480+'
          },
          {
            name: 'Muebles',
            desc: 'Salón, dormitorio, oficina, exterior',
            count: '560+'
          },
          {
            name: 'Decoración',
            desc: 'Cuadros, jarrones, velas, iluminación',
            count: '340+'
          }
        ]
      },
      {
        title: 'Autopartes',
        subtitle: 'Autopartes profesionales con estándares internacionales',
        description: 'La manufactura de autopartes china se ha desarrollado rápidamente. Todos los productos están certificados IATF 16949.',
        subcategories: [
          {
            name: 'Componentes Motor',
            desc: 'Pistones, filtros, bujías, correas',
            count: '320+'
          },
          {
            name: 'Partes Chasis',
            desc: 'Pastillas freno, amortiguadores, suspensión',
            count: '260+'
          },
          {
            name: 'Carrocería',
            desc: 'Parachoques, faros, espejos, limpiaparabrisas',
            count: '240+'
          },
          {
            name: 'Electrónica',
            desc: 'Cargadores, dashcams, GPS, audio',
            count: '160+'
          }
        ]
      },
      {
        title: 'Materiales de Construcción',
        subtitle: 'Materiales de construcción y ferretería de calidad',
        description: 'China es el mayor productor de materiales de construcción del mundo.',
        subcategories: [
          {
            name: 'Materiales Construcción',
            desc: 'Cemento, azulejos, acero, vidrio',
            count: '520+'
          },
          {
            name: 'Materiales Decorativos',
            desc: 'Suelos, papel pintado, pintura',
            count: '480+'
          },
          {
            name: 'Ferretería',
            desc: 'Cerraduras, bisagras, tornillos, tuberías',
            count: '560+'
          },
          {
            name: 'Ferretería Baño',
            desc: 'Grifos, soportes ducha, portatoallas',
            count: '240+'
          }
        ]
      }
    ],
    whyUsDetail: {
      title: '¿Por qué Elegir Explore China?',
      subtitle: 'Seis ventajas clave para su compra transfronteriza',
      items: [
        {
          title: 'Directo de la Fuente, Mejores Precios',
          desc: 'Conexión con más de 5.000 fábricas premium. Ahorro promedio del 15%-30%.',
          features: [
            'Conexión directa a fábricas',
            'Más de 5.000 fábricas asociadas',
            'Ahorro del 15%-30%'
          ]
        },
        {
          title: 'QC Integral, Calidad Garantizada',
          desc: 'Sistema completo con asociaciones SGS, TUV.',
          features: [
            'Control IQC/IPQC/OQC',
            'Asociaciones SGS/TUV/BV',
            'Certificación CE/FCC/RoHS'
          ]
        },
        {
          title: 'Servicio Integral',
          desc: 'Servicios de cadena completa desde búsqueda hasta aduanas.',
          features: [
            'Ocho servicios principales',
            'Una sola ventana',
            'Gestión de principio a fin'
          ]
        },
        {
          title: 'Equipo Multilingüe',
          desc: 'Dominio de chino, inglés, vietnamita, español e italiano.',
          features: [
            'Cinco idiomas principales',
            'Traductores profesionales',
            'Interpretación + traducción'
          ]
        },
        {
          title: 'Personalización Flexible',
          desc: 'OEM/ODM desde diseño hasta producción en masa.',
          features: [
            'Soporte OEM/ODM',
            'Prototipado 7-15 días',
            'Logo + embalaje de marca'
          ]
        },
        {
          title: 'Garantía Postventa',
          desc: 'Sistema completo con soporte 7x24.',
          features: [
            'Soporte 7x24',
            'Respuesta rápida',
            'Mecanismo de devolución'
          ]
        }
      ]
    }
  },
  it: {
    nav: {
      home: 'Home',
      products: 'Prodotti',
      services: 'Servizi',
      about: 'Chi Siamo',
      contact: 'Contatti',
      getQuote: 'Richiedi Preventivo'
    },
    hero: {
      badge: 'Piattaforma Integrata per Acquisti dalla Cina',
      title: 'Explore China',
      titleHighlight: 'Connetti alle Opportunità Globali',
      subtitle: 'Dalla ricerca prodotti alla logistica transfrontaliera, offriamo soluzioni complete. Controllo qualità, magazzino, dogane, traduzione — vi serve un solo partner.',
      cta1: 'Sfoglia Prodotti',
      cta2: 'Scopri di Più',
      stats: {
        products: 'Prodotti di Qualità',
        countries: 'Paesi Serviti',
        years: 'Anni di Esperienza',
        satisfaction: 'Tasso di Soddisfazione'
      }
    },
    services: {
      sectionTitle: 'Servizi Completi a Catena Integrata',
      sectionSubtitle: 'Dall\'origine alla consegna, copriamo ogni fase del commercio transfrontaliero',
      items: [
        {
          title: 'Fornitura Prodotti',
          desc: 'Selezione accurata di prodotti manifatturieri cinesi di alta qualità in elettronica, macchinari, tessili e altro ancora.'
        },
        {
          title: 'Controllo Qualità',
          desc: 'Team professionale QC con ispezione in entrata, in processo e finale per garantire standard internazionali.'
        },
        {
          title: 'Gestione Magazzini',
          desc: 'Operiamo centri di stoccaggio intelligenti moderni nelle principali città commerciali come Guangzhou, Shenzhen, Yiwu, con una superficie totale superiore a 50.000 metri quadrati. Il nostro sistema di stoccaggio utilizza software WMS avanzato per realizzare la gestione digitale dell\'intero processo, inclusa ricezione, stoccaggio, smistamento, imballaggio ed etichettatura. Offriamo magazzinaggio mini da 1-50㎡, mini magazzini da 51-100㎡, magazzini grandi da 100-1000㎡, a breve e lungo termine. Offriamo anche stoccaggio a catena del freddo e servizi di ricezione, spedizione e carico.'
        },
        {
          title: 'Spedizioni e Logistica',
          desc: 'Canali globali integrati con soluzioni multimodali di trasporto marittimo, aereo e ferroviario.'
        },
        {
          title: 'Servizio di Interpretariato',
          desc: 'Interpreti professionisti per comunicazione senza barriere'
        },
        {
          title: 'Sdoganamento',
          desc: 'Conoscenza approfondita delle politiche doganali mondiali per commercio senza complicazioni.'
        },
        {
          title: 'Certificato di Origine',
          desc: 'Gestione di certificati di origine (CO, Form A, Form E, ecc.) per agevolazioni tariffarie.'
        },
        {
          title: 'Produzione Personalizzata',
          desc: 'Servizi OEM/ODM dal design e prototipazione alla produzione in serie.'
        }
      ]
    },
    products: {
      sectionTitle: 'Categorie Popolari',
      sectionSubtitle: 'Manifattura cinese di qualità in molteplici settori',
      categories: [
        {
          name: 'Elettronica',
          desc: 'Accessori mobili, casa intelligente, consumo',
          count: '2,800+',
          image: '/images/category-electronics.jpg',
          hotProducts: [
            { name: 'Caricatore Rapido GaN Multi-Porta', desc: '4 porte Type-C ricarica rapida' },
            { name: 'Power Bank 10000mAh Digitale', desc: 'PD22.5W con display LED' },
            { name: 'Auricolari Wireless M52', desc: 'Suono HD per dormire sul fianco' },
            { name: 'Proiettore Intelligente 4K', desc: 'Alta luminosità, mirroring telefono' }
          ]
        },
        {
          name: 'Macchinari',
          desc: 'Attrezzature industriali, utensileria, automazione',
          count: '1,500+',
          image: '/images/category-machinery.jpg',
          hotProducts: [
            { name: 'Macchina Taglio Laser Fibra', desc: 'CNC taglio laser metal per produzione precisa' },
            { name: 'Set Utensili Elettrici Senza Spazzole', desc: '220V industriale con supporto OEM' },
            { name: 'Macchina Imballaggio Semi-Automatica', desc: 'Fasciatura cartoni per logistica' },
            { name: 'Pressa Termica Pneumatica', desc: 'Base 40x60 per stampa a transfer' }
          ]
        },
        {
          name: 'Tessile',
          desc: 'Tessuti, abbigliamento, casa, moda',
          count: '3,200+',
          image: '/images/category-textiles.jpg',
          hotProducts: [
            { name: 'Tessuto Viscosa Stampata Digitale', desc: 'Motivi floreali 2025 con spandex' },
            { name: 'Tessuto Maglia Tencel Cotone Lino', desc: 'Multi-materiale per estate' },
            { name: 'Maglia Seta Cashmere', desc: '80% seta + 18% cashmere premium' },
            { name: 'Set Biancheria Cotone', desc: 'I più venduti sotto 50 RMB' }
          ]
        },
        {
          name: 'Casa e Giardino',
          desc: 'Cucina, bagno, mobili, decorazione',
          count: '2,100+',
          image: '/images/category-home.jpg',
          hotProducts: [
            { name: 'Dispositivi Casa Intelligente', desc: 'IoT con controllo remoto APP' },
            { name: 'Organizzatori Cucina', desc: 'Alto tasso di riacquisto' },
            { name: 'Cuscino Massaggio Collo Elettrico', desc: 'Forma U con riscaldamento' },
            { name: 'Mobili Legno Massello', desc: 'Design minimalista per mercati asiatici' }
          ]
        },
        {
          name: 'Autoricambi',
          desc: 'Ricambi auto, accessori moto',
          count: '980+',
          image: '/images/category-auto.jpg',
          hotProducts: [
            { name: 'Modulo Stazione Ricarica EV', desc: 'Resistente alte temperature, 200% crescita' },
            { name: 'Strumento Diagnostico OBD', desc: 'Scansione completa, 50% margine' },
            { name: 'Cerchi Lega Magnesio', desc: 'Vendite eBay cresciute 10x' },
            { name: 'Parti Modifica Fibra Carbonio', desc: 'Mercato globale supera $52 miliardi' }
          ]
        },
        {
          name: 'Materiali',
          desc: 'Edilizia, ferramenta, raccorderia',
          count: '1,800+',
          image: '/images/category-building.jpg',
          hotProducts: [
            { name: 'Serratura Intelligente', desc: 'Impronta/password/card/APP, 30% crescita' },
            { name: 'Set Ferramenta Cucina Bagno', desc: 'Nano rivestimento, anti-batterico' },
            { name: 'Parti Installazione Ricarica EV', desc: 'Connettori impermeabili, bulloni zincati' },
            { name: 'Ferramenta Finestre Modulare', desc: 'Design modulare minimalista' }
          ]
        }
      ],
      viewAll: 'Vedi Tutti i Prodotti'
    },
    whyUs: {
      sectionTitle: 'Perché Scegliere Explore China',
      sectionSubtitle: 'Non siamo solo un fornitore — siamo il vostro partner affidabile a lungo termine',
      items: [
        {
          title: 'Diretto dalla Fabbrica',
          desc: 'Connessione diretta con fabbriche cinesi, eliminando intermediari per i migliori prezzi.',
          icon: 'factory'
        },
        {
          title: 'Garanzia di Qualità',
          desc: 'Sistema rigoroso di qualificazione fornitori e QC completo.',
          icon: 'shield'
        },
        {
          title: 'Logistica Efficiente',
          desc: 'Risorse logistiche globali con opzioni marittime, aeree e express.',
          icon: 'truck'
        },
        {
          title: 'Team Esperto',
          desc: 'Professionisti esperti nel commercio internazionale dalla A alla Z.',
          icon: 'users'
        },
        {
          title: 'Servizio Multilingue',
          desc: 'Cinese, inglese, vietnamita, spagnolo e italiano — comunicazione senza barriere.',
          icon: 'languages'
        },
        {
          title: 'Assistenza Post-Vendita',
          desc: 'Sistema completo di assistenza post-vendita con risposta rapida.',
          icon: 'headphones'
        }
      ]
    },
    cta: {
      title: 'Pronti a Iniziare il Vostro Viaggio di Acquisti dalla Cina?',
      subtitle: 'Siate voi un piccolo rivenditore o un grande grossista, abbiamo la soluzione giusta per voi.',
      btn1: 'Contattateci',
      btn2: 'Scarica Catalogo'
    },
    about: {
      sectionTitle: 'Su Explore China',
      sectionSubtitle: 'Radici in Cina, Servizio Globale',
      p1: 'Explore China è una piattaforma integrata di servizi di commercio transfrontaliero con sede a Guangzhou, Cina. Sfruttando la potente capacità manifatturiera cinese, ci dedichiamo a offrire prodotti premium e servizi commerciali completi.',
      p2: 'Il nostro team è composto da professionisti esperti nel commercio internazionale, competenti in più lingue e familiari con le normative doganali di tutto il mondo.',
      p3: 'Nel corso degli anni, abbiamo servito con successo migliaia di clienti dal Sud-Est asiatico, Europa, Sud America e Africa.',
      values: [
        {
          title: 'Integrità',
          desc: 'Costruire relazioni di fiducia basate sull\'onestà'
        },
        {
          title: 'Professionalità',
          desc: 'Servizio di alta qualità con competenza professionale'
        },
        {
          title: 'Efficienza',
          desc: 'Creare massimo valore commerciale attraverso esecuzione efficiente'
        },
        {
          title: 'Innovazione',
          desc: 'Ottimizzazione continua con pensiero innovativo'
        }
      ]
    },
    contact: {
      sectionTitle: 'Contattateci',
      sectionSubtitle: 'Siamo pronti ad aiutarvi in qualsiasi momento',
      modalSubtitle: 'Seleziona il tuo metodo di contatto preferito',
      info: {
        address: 'Zhujiang New Town, Distretto Tianhe, Guangzhou, Cina',
        email: 'gwt1502@163.com / yuchouchou11@163.com',
        phone: '+86 139 2365 8327',
        whatsapp: '+86 13923658328',
        hours: 'Lunedì - Venerdì 9:00 - 18:00 (GMT+8)'
      },
      form: {
        name: 'Il Tuo Nome',
        email: 'Indirizzo Email',
        phone: 'Telefono',
        company: 'Nome Azienda',
        message: 'Descrivi le tue esigenze...',
        submit: 'Invia Messaggio',
        success: 'Messaggio inviato! Risponderemo il prima possibile.'
      }
    },
    footer: {
      desc: 'Piattaforma integrata per acquisti dalla Cina con prodotti premium e servizi commerciali completi.',
      quickLinks: 'Link Rapidi',
      services: 'Servizi',
      contactUs: 'Contatti',
      copyright: '© 2026 Explore China. Tutti i diritti riservati.',
      privacy: 'Privacy Policy',
      terms: 'Termini di Servizio'
    },
    page: {
      backToHome: 'Torna alla Home',
      learnMore: 'Scopri di Più',
      ourFeatures: 'I Nostri Vantaggi',
      ourProcess: 'Il Nostro Processo',
      relatedServices: 'Servizi Correlati',
      relatedProducts: 'Prodotti Correlati',
      viewAll: 'Vedi Tutto',
      sendInquiry: 'Invia Richiesta',
      hotProducts: 'Prodotti Popolari',
      hotProductsDesc: 'I più venduti selezionati con garanzia di qualità, spedizione mondiale',
      clientPromise: 'La Nostra Promessa',
      promiseQuality: 'Promessa di Qualità',
      promiseQualityDesc: 'Tutti i prodotti sono sottoposti a rigoroso controllo qualità, rimborso totale se non qualificato',
      promiseDelivery: 'Promessa di Consegna',
      promiseDeliveryDesc: 'Impegnati a consegnare in tempo, risarcimento per ritardi',
      promiseService: 'Promessa di Servizio',
      promiseServiceDesc: 'Supporto online 24/7, rispondendo alle vostre esigenze in qualsiasi momento',
      promisePartner: 'Promessa di Partnership',
      promisePartnerDesc: 'Non solo fornitore, ma vostro partner commerciale affidabile a lungo termine',
      cooperativeSuppliers: 'Fornitori Partner',
      qualityRate: 'Tasso di Qualità',
      responseTime: 'Tempo di Risposta',
      exportCountries: 'Paesi di Esportazione',
      qualityAssured: 'Qualità Garantita',
      qualityAssuredDesc: 'Controllo qualità processo completo, certificazione ISO',
      globalShipping: 'Spedizione Globale',
      globalShippingDesc: 'Trasporto multimodale: mare, terra e aereo',
      fastDelivery: 'Consegna Rapida',
      fastDeliveryDesc: 'Consegna rapida 15-30 giorni',
      exportExperience: 'Esperienza di Esportazione',
      exportExperienceDesc: 'Esperienza di esportazione in 80+ paesi',
    },
    serviceDetail: [
      {
        title: 'Fornitura Prodotti',
        subtitle: 'Manifattura cinese premium, diretta dalla fonte',
        description: 'Il nostro servizio di fornitura copre sei categorie principali con oltre 5.000 fabbriche premium verificate in tutta la Cina.',
        features: [
          {
            title: 'Diretto dalla Fonte',
            desc: 'Connessione diretta con fabbriche cinesi premium, eliminando i margini degli intermediari.'
          },
          {
            title: 'Categorie Complete',
            desc: 'Elettronica, macchinari, tessile, casa, autoricambi e materiali.'
          },
          {
            title: 'Acquisti Flessibili',
            desc: 'Supporto per ordini di prova e acquisti all\'ingrosso.'
          },
          {
            title: 'Garanzia di Qualità',
            desc: 'Sistema rigoroso di qualificazione con ispezione in loco.'
          }
        ],
        process: [
          {
            title: 'Analisi Requisiti',
            desc: 'Comprensione approfondita di esigenze, specifiche e budget.'
          },
          {
            title: 'Abbinamento',
            desc: 'Abbinamento preciso dei fornitori con visite in loco.'
          },
          {
            title: 'Conferma Campioni',
            desc: 'Coordinamento campioni con verifica QC.'
          },
          {
            title: 'Produzione in Serie',
            desc: 'Monitoraggio completo con controllo qualità.'
          }
        ]
      },
      {
        title: 'Controllo Qualità',
        subtitle: 'QC professionale completo per standard internazionali',
        description: 'Servizio di controllo qualità con IQC, IPQC e OQC. Familiarità con CE, FCC, RoHS, UL.',
        features: [
          {
            title: 'QC Completo',
            desc: 'Controllo completo in entrata, in processo e in uscita.'
          },
          {
            title: 'Standard Internazionali',
            desc: 'CE, FCC, RoHS, UL e altri standard.'
          },
          {
            title: 'Report Professionali',
            desc: 'Report dettagliati con foto, dati e raccomandazioni.'
          },
          {
            title: 'Partner Terze Parti',
            desc: 'Partnership con SGS, TUV, BV.'
          }
        ],
        process: [
          {
            title: 'Pianificazione',
            desc: 'Standard dettagliati e piani di campionamento (AQL).'
          },
          {
            title: 'Ispezione',
            desc: 'Ingegneri QC visitano fabbriche per test completi.'
          },
          {
            title: 'Report',
            desc: 'Report QC entro 24 ore.'
          },
          {
            title: 'Follow-up',
            desc: 'Raccomandazioni e monitoraggio azioni correttive.'
          }
        ]
      },
      {
        title: 'Gestione Magazzino',
        subtitle: 'Magazzino intelligente moderno',
        description: 'Centri di magazzino intelligente a Guangzhou, Shenzhen, Yiwu con oltre 50.000 metri quadrati.',
        features: [
          {
            title: 'Gestione Intelligente',
            desc: 'Sistema WMS con monitoraggio inventario in tempo reale.'
          },
          {
            title: 'Servizi Completi',
            desc: 'Ricezione, smistamento, imballaggio, etichettatura.'
          },
          {
            title: 'Sicurezza',
            desc: 'Sorveglianza 24/7, sistemi antincendio.'
          },
          {
            title: 'Prezzi Flessibili',
            desc: 'Fatturazione per volume, unità o durata.'
          }
        ],
        process: [
          {
            title: 'Ricezione',
            desc: 'Verifica, ispezione, inserimento nel sistema WMS.'
          },
          {
            title: 'Gestione Inventario',
            desc: 'Audit regolari e report in tempo reale.'
          },
          {
            title: 'Elaborazione',
            desc: 'Smistamento, imballaggio ed etichettatura.'
          },
          {
            title: 'Spedizione',
            desc: 'Verifica in uscita e coordinamento ritiro.'
          }
        ]
      },
      {
        title: 'Spedizioni e Logistica',
        subtitle: 'Logistica globale con tempi controllabili',
        description: 'Alleanze con DHL, FedEx, UPS, TNT e compagnie marittime leader per trasporto multimodale.',
        features: [
          {
            title: 'Trasporto Multimodale',
            desc: 'Opzioni marittime, aeree, ferroviarie e express.'
          },
          {
            title: 'Tracciamento',
            desc: 'Tracciamento logistico in tempo reale.'
          },
          {
            title: 'Tariffe Competitive',
            desc: 'Partnership a lungo termine per tariffe agevolate.'
          },
          {
            title: 'Porta a Porta',
            desc: 'Logistica completa da fabbrica a magazzino.'
          }
        ],
        process: [
          {
            title: 'Progettazione',
            desc: 'Piani ottimali secondo tipo di carico e destinazione.'
          },
          {
            title: 'Prenotazione',
            desc: 'Prenotazione con trasportatori e coordinamento.'
          },
          {
            title: 'Monitoraggio',
            desc: 'Monitoraggio completo dello stato di trasporto.'
          },
          {
            title: 'Consegna',
            desc: 'Assistenza doganale e conferma ricezione.'
          }
        ]
      },
      {
        title: 'Servizio di Interpretariato e Traduzione',
        subtitle: 'Interpreti professionisti per una comunicazione senza barriere',
        description: 'Vi mettiamo in contatto con interpreti professionisti per visite in fabbrica, negoziazioni commerciali, fiere e ispezioni di qualità. I nostri interpreti padroneggiano il cinese e la vostra lingua obiettivo.',
        features: [
          {
            title: 'Accompagnamento Completo',
            desc: 'Dal ritiro in aeroporto all\'accompagnamento, interpreti al vostro fianco in ogni attività.'
          },
          {
            title: 'Esperienza Settoriale',
            desc: 'Interpreti con esperienza nel commercio internazionale e terminologia specializzata.'
          },
          {
            title: 'Piani Flessibili',
            desc: 'Servizi giornalieri, settimanali o per progetto per diversi programmi di acquisto.'
          },
          {
            title: 'Prezzi Trasparenti',
            desc: 'Prezzi chiari senza costi nascosti, incluse le spese di viaggio dell\'interprete.'
          }
        ],
        process: [
          {
            title: 'Valutazione delle Esigenze',
            desc: 'Comprensione del vostro itinerario, esigenze linguistiche e programma.'
          },
          {
            title: 'Assegnazione Interprete',
            desc: 'Assegnazione dell\'interprete più adatto e conferma dei dettagli.'
          },
          {
            title: 'Accompagnamento',
            desc: 'Interpretazione e supporto alla comunicazione professionale durante il viaggio.'
          },
          {
            title: 'Feedback',
            desc: 'Raccolta di feedback per il miglioramento continuo della qualità.'
          }
        ]
      },
      {
        title: 'Sdoganamento',
        subtitle: 'Conoscenza esperta delle politiche doganali',
        description: 'Team con ampia esperienza in politiche tariffarie e requisiti di ispezione.',
        features: [
          {
            title: 'Esperti',
            desc: 'Conoscenza approfondita delle politiche doganali.'
          },
          {
            title: 'Sdoganamento Efficiente',
            desc: 'Sistemi elettronici per elaborazione rapida.'
          },
          {
            title: 'Pianificazione Fiscale',
            desc: 'Uso di accordi di libero scambio.'
          },
          {
            title: 'Conformità',
            desc: 'Documentazione completa e conforme.'
          }
        ],
        process: [
          {
            title: 'Revisione',
            desc: 'Revisione di fatture, liste e contratti.'
          },
          {
            title: 'Dichiarazione',
            desc: 'Dichiarazione elettronica e elaborazione tasse.'
          },
          {
            title: 'Ispezione',
            desc: 'Coordinamento con ispezioni doganali.'
          },
          {
            title: 'Rilascio',
            desc: 'Ritiro e trasporto post-rilascio.'
          }
        ]
      },
      {
        title: 'Certificato di Origine',
        subtitle: 'Gestione di certificati per agevolazioni tariffarie',
        description: 'Gestione di CO, Form A, Form E, Form P, Form F per riduzioni tariffarie.',
        features: [
          {
            title: 'Tipologie',
            desc: 'CO, Form A, Form E, Form P, Form F.'
          },
          {
            title: 'Emissione Rapida',
            desc: 'CO nello stesso giorno; Form in 1-3 giorni.'
          },
          {
            title: 'Benefici',
            desc: 'Sfruttamento di accordi di libero scambio.'
          },
          {
            title: 'Orientamento',
            desc: 'Guida nella selezione e compilazione.'
          }
        ],
        process: [
          {
            title: 'Valutazione',
            desc: 'Valutazione del tipo più adeguato.'
          },
          {
            title: 'Preparazione',
            desc: 'Guida nella preparazione documenti.'
          },
          {
            title: 'Elaborazione',
            desc: 'Presentazione e monitoraggio.'
          },
          {
            title: 'Consegna',
            desc: 'Consegna immediata dopo approvazione.'
          }
        ]
      },
      {
        title: 'Produzione Personalizzata',
        subtitle: 'OEM/ODM dal design alla produzione',
        description: 'Servizi professionali di OEM e ODM per costruire marchi propri.',
        features: [
          {
            title: 'OEM',
            desc: 'Produzione secondo campioni o disegni del cliente.'
          },
          {
            title: 'ODM',
            desc: 'Soluzioni complete dal design alla produzione.'
          },
          {
            title: 'Prototipazione Rapida',
            desc: 'Campioni in 7-15 giorni lavorativi.'
          },
          {
            title: 'Imballaggio di Marca',
            desc: 'Design logo, imballaggio e manuali.'
          }
        ],
        process: [
          {
            title: 'Discussione',
            desc: 'Comprensione dettagliata delle esigenze.'
          },
          {
            title: 'Design',
            desc: 'Design e creazione prototipi.'
          },
          {
            title: 'Stampi',
            desc: 'Sviluppo stampi post-conferma.'
          },
          {
            title: 'Produzione',
            desc: 'Produzione in serie con QC completo.'
          }
        ]
      }
    ],
    productDetail: [
      {
        title: 'Elettronica',
        subtitle: 'Manifattura elettronica cinese — Qualità e Innovazione',
        description: 'La Cina è la più grande base di manifattura elettronica al mondo. La nostra categoria copre accessori mobili, casa intelligente, elettronica di consumo e periferiche.',
        subcategories: [
          {
            name: 'Accessori Mobili',
            desc: 'Cover, caricatori, cavi, auricolari, pellicole',
            count: '1,200+'
          },
          {
            name: 'Casa Intelligente',
            desc: 'Lampadine, prese, telecamere, serrature smart',
            count: '680+'
          },
          {
            name: 'Elettronica di Consumo',
            desc: 'Altoparlanti, tablet, smartwatch, action cam',
            count: '520+'
          },
          {
            name: 'Periferiche PC',
            desc: 'Tastiere, mouse, monitor, hub USB',
            count: '400+'
          }
        ]
      },
      {
        title: 'Macchinari',
        subtitle: 'Macchinari industriali con prestazioni affidabili',
        description: 'La manifattura di macchinari cinesi occupa una posizione globale importante.',
        subcategories: [
          {
            name: 'Attrezzature Industriali',
            desc: 'Macchine CNC, tagliatrici laser, iniettrici',
            count: '580+'
          },
          {
            name: 'Utensileria',
            desc: 'Utensili elettrici, manuali, pneumatici',
            count: '420+'
          },
          {
            name: 'Automazione',
            desc: 'PLC, servomotori, sensori, robot',
            count: '280+'
          },
          {
            name: 'Macchinari Edilizi',
            desc: 'Parti di escavatore, gru, calcestruzzo',
            count: '220+'
          }
        ]
      },
      {
        title: 'Tessile',
        subtitle: 'La più grande base di produzione tessile al mondo',
        description: 'La Cina è il più grande produttore tessile al mondo, coprendo l\'intera catena dai tessuti agli accessori moda.',
        subcategories: [
          {
            name: 'Tessuti',
            desc: 'Cotone, poliestere, seta, maglia',
            count: '960+'
          },
          {
            name: 'Abbigliamento',
            desc: 'Moda maschile, femminile, infantile, sport',
            count: '1,100+'
          },
          {
            name: 'Tessile Casa',
            desc: 'Biancheria, tende, asciugamani, tappeti',
            count: '680+'
          },
          {
            name: 'Accessori Moda',
            desc: 'Cappelli, sciarpe, guanti, borse',
            count: '460+'
          }
        ]
      },
      {
        title: 'Casa e Giardino',
        subtitle: 'Prodotti per la casa di qualità',
        description: 'La manifattura cinese di articoli per la casa ha una catena completa con forti capacità di design.',
        subcategories: [
          {
            name: 'Cucina',
            desc: 'Pentole, coltelli, stoviglie, organizzatori',
            count: '720+'
          },
          {
            name: 'Bagno',
            desc: 'Docce, rubinetti, mobili, sanitari',
            count: '480+'
          },
          {
            name: 'Mobili',
            desc: 'Soggiorno, camera, ufficio, esterno',
            count: '560+'
          },
          {
            name: 'Decorazione',
            desc: 'Quadri, vasi, candele, illuminazione',
            count: '340+'
          }
        ]
      },
      {
        title: 'Autoricambi',
        subtitle: 'Autoricambi professionali con standard internazionali',
        description: 'La manifattura di autoricambi cinesi si è sviluppata rapidamente. Tutti i prodotti sono certificati IATF 16949.',
        subcategories: [
          {
            name: 'Componenti Motore',
            desc: 'Pistoni, filtri, candele, cingoli',
            count: '320+'
          },
          {
            name: 'Parti Telaio',
            desc: 'Pastiglie freno, ammortizzatori, sospensione',
            count: '260+'
          },
          {
            name: 'Carrozzeria',
            desc: 'Paraurti, fari, specchietti, tergicristalli',
            count: '240+'
          },
          {
            name: 'Elettronica',
            desc: 'Caricatori, dashcam, GPS, audio',
            count: '160+'
          }
        ]
      },
      {
        title: 'Materiali da Costruzione',
        subtitle: 'Materiali edili e ferramenta di qualità',
        description: 'La Cina è il più grande produttore di materiali da costruzione al mondo.',
        subcategories: [
          {
            name: 'Materiali Edili',
            desc: 'Cemento, piastrelle, acciaio, vetro',
            count: '520+'
          },
          {
            name: 'Materiali Decorativi',
            desc: 'Pavimenti, carta da parati, vernice',
            count: '480+'
          },
          {
            name: 'Ferramenta',
            desc: 'Serrature, cerniere, viti, tubi',
            count: '560+'
          },
          {
            name: 'Ferramenta Bagno',
            desc: 'Rubinetti, supporti doccia, portasciugamani',
            count: '240+'
          }
        ]
      }
    ],
    whyUsDetail: {
      title: 'Perché Scegliere Explore China',
      subtitle: 'Sei vantaggi chiave per il vostro approvvigionamento transfrontaliero',
      items: [
        {
          title: 'Diretto dalla Fonte, Migliori Prezzi',
          desc: 'Connessione con oltre 5.000 fabbriche premium. Risparmio medio del 15%-30%.',
          features: [
            'Connessione diretta a fabbriche',
            'Oltre 5.000 fabbriche partner',
            'Risparmio 15%-30%'
          ]
        },
        {
          title: 'QC Completo, Qualità Garantita',
          desc: 'Sistema completo con partnership SGS, TUV.',
          features: [
            'Controllo IQC/IPQC/OQC',
            'Partnership SGS/TUV/BV',
            'Certificazione CE/FCC/RoHS'
          ]
        },
        {
          title: 'Servizio Integrato',
          desc: 'Servizi di catena completa dalla ricerca alle dogane.',
          features: [
            'Otto servizi principali',
            'Una sola finestra',
            'Gestione dalla A alla Z'
          ]
        },
        {
          title: 'Team Multilingue',
          desc: 'Padronanza di cinese, inglese, vietnamita, spagnolo e italiano.',
          features: [
            'Cinque lingue principali',
            'Traduttori professionali',
            'Interpretazione + traduzione'
          ]
        },
        {
          title: 'Personalizzazione Flessibile',
          desc: 'OEM/ODM dal design alla produzione in serie.',
          features: [
            'Supporto OEM/ODM',
            'Prototipazione 7-15 giorni',
            'Logo + imballaggio marca'
          ]
        },
        {
          title: 'Garanzia Post-Vendita',
          desc: 'Sistema completo con supporto 7x24.',
          features: [
            'Supporto 7x24',
            'Risposta rapida',
            'Meccanismo di reso'
          ]
        }
      ]
    }
  }
};

export const languageNames = {
  zh: '中文',
  en: 'English',
  vi: 'Tiếng Việt',
  es: 'Español',
  it: 'Italiano',
};

export const languageFlags = {
  zh: '🇨🇳',
  en: '🇺🇸',
  vi: '🇻🇳',
  es: '🇪🇸',
  it: '🇮🇹',
};

export default translations;
