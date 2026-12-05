const C={learn:['Learning','#cfe3f7'],practice:['Practice','#d8efe4'],build:['Building','#f8d4b0'],read:['Reading','#fde8a8'],review:['Review & planning','#ece4dc']};
const BC={learn:'#6aa6dc',practice:'#3fae7a',build:'#ff4d2d',read:'#e8b400',review:'#af8c79'};
const PH=[
{n:'Foundations',w:[1,4],c:'#fde8a8',goal:'Learn the basics and build a small first project.',
A:['Course A','Placeholder: your main course. Watch one lesson, then practise what it showed.','learn'],
B:['Course B','Placeholder: a second course or book that supports the first.','learn'],
build:['Project work','Placeholder: build something small with what you learned this week.','build'],
drill:['Daily practice','Placeholder: one short exercise, timed.','practice'],
dsa:['Reading','Placeholder: a chapter or an article on your topic.','read'],
fri:['Plan and tidy up','Placeholder: review your notes and plan the next few days.','review'],
ms:['Course A halfway','First small project finished','20 practice exercises done']},
{n:'Build and apply',w:[5,8],c:'#f8d4b0',goal:'Use what you learned in a bigger project and share it.',
A:['Course A','Placeholder: finish your main course.','learn'],
B:['Course C','Placeholder: a more advanced course for the next step.','learn'],
build:['Project work','Placeholder: your main project. Commit or save progress every session.','build'],
drill:['Daily practice','Placeholder: a harder exercise, timed.','practice'],
dsa:['Reading','Placeholder: read about how others solved a similar problem.','read'],
fri:['Share and reflect','Placeholder: write up what you built and what you would do next.','review'],
ms:['Course A finished','Main project shared','A short write-up published']}];
const REV=['Weekly review','Placeholder: look back at the week and plan the next one.','review'];
const STR=['Stretch (optional)','One more session on whatever is behind.','build'];
const DAYS={1:[['drill',1],['A',2]],2:[['A',1],['build',2]],3:[['drill',1],['B',2]],4:[['build',2],['dsa',1]],5:[['drill',1],['fri',1]],6:[['A',2],['build',2]],0:[['build',2],['rev',1]]};
const COURSES=[
{n:'Course A',by:'Placeholder provider',k:'learn',when:'Weeks 1 to 8',u:'',why:'Placeholder. Edit this course to add its real name, teacher and link.'},
{n:'Course B',by:'Placeholder provider',k:'learn',when:'Weeks 1 to 4',u:'',why:'Placeholder. A second course or book that supports Course A.'},
{n:'Course C',by:'Placeholder provider',k:'learn',when:'Weeks 5 to 8',u:'',why:'Placeholder. The next step once the basics are in place.'}];
const PROJ=[
{n:'Project 1: a small first project',w:'Weeks 2 to 4',s:'Placeholder: the tools you are learning',st:['Pick a small problem you care about.','Build the simplest version that works.','Write a short note on how to run or use it.','Share it with one person and ask for feedback.']},
{n:'Project 2: your main project',w:'Weeks 5 to 8',s:'Placeholder: the tools you are learning',st:['Choose a bigger problem that builds on Project 1.','Plan it in three or four steps.','Build it one step per week.','Write it up and share it.']}];
const NOTES=[{id:1,t:'Write questions here as they come up while you study. (sample)',c:'n1'},{id:2,t:'Delete these samples once you have your own. (sample)',c:'n2'}];
const TPLN={name:'Sample plan',weeks:8,desc:'An 8-week example with placeholder courses, daily tasks and two projects. Rename and edit everything to fit your goal.',rhythm:'2 to 3 sessions on weekdays, 3 to 4 at the weekend. Bad day? Do one session and keep moving. Tap a day to see it in Progress.',projH:'Two projects, the second built on the first',projL:'Placeholder projects. Tick steps off as you go.',taskPh:'Read chapter 3'};
