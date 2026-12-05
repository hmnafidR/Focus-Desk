const C={learn:['Learning','#cfe3f7'],read:['Reading','#fde8a8'],practice:['Practice','#d8efe4'],build:['Hands-on work','#f8d4b0'],review:['Review & planning','#ece4dc']};
const BC={learn:'#6aa6dc',read:'#e8b400',practice:'#3fae7a',build:'#ff4d2d',review:'#af8c79'};
const PH=[
{n:'Getting started',w:[1,4],c:'#fde8a8',goal:'Build a steady habit and cover the basics.',
A:['Sample course','Placeholder. Watch one lesson, then try what it showed.','learn'],
B:['Sample book','Placeholder. Read a chapter and note one idea to use.','read'],
build:['Hands-on practice','Placeholder. Apply what you learned this week.','build'],
drill:['Daily practice','Placeholder. One short exercise, timed.','practice'],
dsa:['Sample video','Placeholder. One video or talk on your topic.','learn'],
fri:['Plan and tidy up','Placeholder. Review your notes and plan the next few days.','review'],
ms:['Halfway through the course','Book finished','A daily practice habit']},
{n:'Going deeper',w:[5,8],c:'#f8d4b0',goal:'Finish what you started and use it.',
A:['Sample course','Placeholder. Finish the course.','learn'],
B:['Sample article','Placeholder. Read something more advanced on your topic.','read'],
build:['Hands-on practice','Placeholder. Use what you learned on something real.','build'],
drill:['Daily practice','Placeholder. A harder exercise, timed.','practice'],
dsa:['Sample video','Placeholder. One video or talk on your topic.','learn'],
fri:['Reflect','Placeholder. Write down what you learned and what is next.','review'],
ms:['Course finished','Notes written up','Next goal chosen']}];
const REV=['Weekly review','Placeholder. Look back at the week and plan the next one.','review'];
const STR=['Stretch (optional)','One more session on whatever is behind.','build'];
const DAYS={1:[['drill',1],['A',2]],2:[['B',1],['build',2]],3:[['drill',1],['A',2]],4:[['build',2],['dsa',1]],5:[['drill',1],['fri',1]],6:[['A',2],['B',2]],0:[['build',2],['rev',1]]};
const COURSES=[
{ty:'course',n:'Sample course',by:'Placeholder',k:'learn',when:'Weeks 1 to 8',u:'',why:'Placeholder. Tap Edit to change the type, title, author and link.'},
{ty:'book',n:'Sample book',by:'Placeholder',k:'read',when:'Weeks 1 to 4',u:'',why:'Placeholder. Swap in a book you want to read.'},
{ty:'video',n:'Sample video',by:'Placeholder',k:'learn',when:'Any week',u:'',why:'Placeholder. A video, talk or series to watch.'},
{ty:'article',n:'Sample article',by:'Placeholder',k:'read',when:'Weeks 5 to 8',u:'',why:'Placeholder. An article or guide for when you go deeper.'}];
const PROJ=[];
const NOTES=[{id:1,t:'Write questions here as they come up while you study. (sample)',c:'n1'},{id:2,t:'Delete these samples once you have your own. (sample)',c:'n2'}];
const TPLN={name:'Sample plan',weeks:8,desc:'An 8-week example with placeholder courses, books and daily tasks. Rename and edit everything to fit your goal.',rhythm:'2 to 3 sessions on weekdays, 4 at the weekend. Bad day? Do one session and keep moving. Tap a day to see it in Progress.',projH:'',projL:'',taskPh:'Read chapter 3'};
