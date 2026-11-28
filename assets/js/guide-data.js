const topics = [
  { id: 'skeleton', name: '导电骨架', en: 'Conductive frameworks', color: '#bded76', question: '片层如何连成连续的电子通路？', note: '片内导电性、片间接触和骨架连续性共同决定电子从活性表面到集流体的路径。水凝胶自组装与模板生长提供了两种构筑思路。' },
  { id: 'pores', name: '孔道传输', en: 'Pore transport', color: '#edbd86', question: '哪些孔能让电解液中的离子到达表面？', note: '孔宽与离子有效尺寸的匹配影响界面储电。读论文时，把孔径分布与电解液组成、扫描速率及电极厚度一起看。' },
  { id: 'interface', name: '界面储能', en: 'Interfacial storage', color: '#9dc6d4', question: '离子到达界面后，电荷如何储存？', note: '碳表面的双电层、润湿性和表面官能团都会影响测得的电容。需要结合电位窗口与电解液，判断不同机制的贡献。' },
  { id: 'device', name: '致密电极', en: 'Electrode packing', color: '#c7b8dc', question: '压实电极时，怎样保留可达的储能界面？', note: '提高堆积密度有利于体积储能，但片层紧密堆叠也可能阻碍离子进入。比较体积指标时，应先核对体积所包含的器件部件。' }
];
const papers = [
  {
    id:'chen', author:'Chen et al.', year:2011, journal:'Nature Materials', doi:'10.1038/nmat3001',
    title:'Three-dimensional flexible and conductive interconnected graphene networks grown by chemical vapour deposition',
    zh:'在三维模板上生长连续石墨烯骨架', topics:['skeleton'], art:'foam', kind:'结构研究',
    finding:'Chen 等以多孔金属为模板，通过化学气相沉积构筑相互连接的石墨烯网络。骨架沿模板在三维空间延伸，提供跨越多个孔的电子通路。',
    reading:'把它作为连续导电骨架的制备依据。论文展示网络的柔性与导电性，若要评价储能性能，还需结合电解液可达面积与器件测试。'
  },{
    id:'zhu', author:'Zhu et al.', year:2011, journal:'Science', doi:'10.1126/science.1200770',
    title:'Carbon-Based Supercapacitors Produced by Activation of Graphene',
    zh:'活化石墨烯，打开纳米孔道', topics:['pores','interface','skeleton'], art:'pore', kind:'器件研究',
    finding:'活化处理将石墨烯衍生材料转变为富含微孔与介孔的碳网络，使电解液可以接触更多内部表面。作者将该材料用于超级电容器电极。',
    reading:'将孔径分布与所用电解液对照阅读。比表面积描述可测得的表面，实际充放电能利用多少还取决于孔的可达性和测试时间尺度。'
  },{
    id:'yang', author:'Yang et al.', year:2013, journal:'Science', doi:'10.1126/science.1239089',
    title:'Liquid-Mediated Dense Integration of Graphene Materials for Compact Capacitive Energy Storage',
    zh:'用液体调节片层间距，构筑致密电极', topics:['device','pores','skeleton'], art:'layer', kind:'器件研究',
    finding:'研究利用液体介导石墨烯片层致密组装，同时在片层间保留离子传输空间。这个策略把电极堆积密度与电解液通达性放在同一设计问题中。',
    reading:'重点区分质量电容与体积电容。比较器件能量密度时，还要核对工作电压和质量或体积归一化所包含的部件。'
  },{
    id:'xu', author:'Xu et al.', year:2010, journal:'ACS Nano', doi:'10.1021/nn101187z',
    title:'Self-Assembled Graphene Hydrogel via a One-Step Hydrothermal Process',
    zh:'从分散片层到自支撑水凝胶', topics:['skeleton','pores'], art:'foam', kind:'结构研究',
    finding:'氧化石墨烯在水热过程中还原并自组装为含水的三维片层网络。相连的片层构成固体骨架，孔隙容纳液相。',
    reading:'注意水凝胶、干燥后的骨架与工作电极之间的状态差异。显微图所示孔形貌会随制样方式而改变。'
  },{
    id:'chmiola', author:'Chmiola et al.', year:2006, journal:'Science', doi:'10.1126/science.1132195',
    title:'Anomalous Increase in Carbon Capacitance at Pore Sizes Less Than 1 Nanometer',
    zh:'亚纳米碳孔中的电容变化', topics:['pores','interface'], art:'pore', kind:'机制研究',
    finding:'研究以孔径可调的碳化物衍生碳为模型，在特定有机电解液中观察到亚纳米孔内的面积归一化电容上升。',
    reading:'该结果与限域环境下离子的排布及溶剂化有关。移用到另一种电解液时，需要重新核对离子尺寸、溶剂和孔径分布。'
  },{
    id:'simon', author:'Simon & Gogotsi', year:2008, journal:'Nature Materials', doi:'10.1038/nmat2297',
    title:'Materials for electrochemical capacitors',
    zh:'从双电层出发理解电容器材料', topics:['interface','pores'], art:'pore', kind:'综述',
    finding:'这篇综述梳理电化学电容器的材料体系，讨论多孔碳的双电层储能及赝电容材料的表面反应。',
    reading:'可作为图谱的机制入口。先明确电荷储存方式，再看电导、孔结构与电解液如何共同限制倍率表现。'
  },{
    id:'elkady', author:'El-Kady et al.', year:2012, journal:'Science', doi:'10.1126/science.1216744',
    title:'Laser Scribing of High-Performance and Flexible Graphene-Based Electrochemical Capacitors',
    zh:'激光直写柔性多孔石墨烯电极', topics:['skeleton','pores'], art:'layer', kind:'器件研究',
    finding:'激光直写将氧化石墨烯转化为导电的多孔石墨烯电极。加工同时改变电极图形、还原程度和片层堆叠。',
    reading:'将柔性器件的弯折条件与电化学测试条件放在一起读，关注电极和集流体之间的接触以及电解液能否进入内部孔隙。'
  },{
    id:'lin', author:'Lin et al.', year:2015, journal:'Science', doi:'10.1126/science.aab3798',
    title:'Nitrogen-doped mesoporous carbon of extraordinary capacitance for electrochemical energy storage',
    zh:'氮掺杂介孔碳的界面储能', topics:['interface','pores'], art:'pore', kind:'器件研究',
    finding:'作者制备氮掺杂介孔碳并研究其电化学储能表现。介孔结构与含氮表面化学提供了同时考察离子输运和界面储能的实例。',
    reading:'将氮物种、孔结构与电解液条件一起分析。元素含量本身难以单独解释电容变化。'
  }
];
