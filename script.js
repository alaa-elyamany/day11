 let tasks=[
{
    ID:"1",Title:"Complete project prroposal",priority:"HIGH",Status:"✕Pending"
},
{
    ID:"2",Title:"Team meeting prepraration",priority:"HIGH",Status:"✕Pending"
},

{
     ID:"3",Title:" prepraration",priority:"MEDIUM",Status:"✕Pending"
},
   

 
 ]
function view(){
    let task= "---YOUR TASKS--- \n"
    for(let i=0;i<tasks.length;i++){
task+= "ID: "+tasks[i].ID + "\n"+"Title: "+ tasks[i].Title+"\n"+"priority: "+tasks[i].priority+"\n"
        +"Status: "+tasks[i].Status+"\n ------------------- \n"
    }
    alert(task)
}
function add(){
      let title=prompt("Enter task title");
       let priority=prompt("Enter priority(low/medium/high):");
 tasks.push({ID:tasks.length+1, Title:title,priority:priority,Status:"✕Pending"});
     alert("task "+ title +" added successfully");
    

}
function complete(){
    view();
    let id=prompt("Enter tne ID of the task to complete:");
    for(let i=0;i<tasks.length;i++){
        if(id==tasks[i].ID){
            tasks[i].Status= "✓completed ";
         alert("Task"+id+"marked as completed");
        }
        
        
    } 
}
function deleted(){
view();
let id_deleted=prompt("Enetr the ID of the task to delete:");
for(let i=0;i<tasks.length;i++){
    if(id_deleted==tasks[i].ID){
        tasks.splice(i,1)
    }
}
alert("Task deleted successfully");
}
function statistics(){
    let counter_compleled=0;
    let counter_priority=0;
    let counter_pending=0;
    for(let i=0;i<tasks.length;i++){
if(tasks[i].Status=="✓completed "){
    counter_compleled++;
}
if(tasks[i].priority=="HIGH"){
    counter_priority++;
}
if(tasks[i].Status=="✕Pending"){
    counter_pending++;
}
    }

    alert("---TASK STATISTICS--- \n"+"total Tasks:"+tasks.length+"\n"+"Completed:"+counter_compleled+"("+((counter_compleled/tasks.length)*100)
    +"%) \n"+"High Priority:"+counter_priority+"\n"+"Pending:"+counter_pending
)
}

let Recipes=[
    {
name:" spagheti",cuisine:" Italian",cooking_time:" 20 mimutes",ingredients:"spagheti,eggs,black peper",instrustions:" \n 1.cook pasta \n 2.add mlack peper \n"
    },
     {
name:"Chicken Curry",cuisine:"IIndain",cooking_time:"45 mimutes",ingredients:"Chicken,Curry powder,milk,onion",
instrustions:" \n 1.saute onions \n 2.Add chicken \n 3.Add spices"
    },
    {name:"ccc",cuisine:"IIndain",cooking_time:"45 mimutes",ingredients:"Chicken,Curry powder,milk,onion",
instrustions:" \n 1.saute onions \n 2.Add chicken \n 3.Add spices"}
]
function VIEW(){
    let view_recipes= "---RECIPES--- \n"
    for(let i=0;i<Recipes.length;i++){
         view_recipes+= "🍳"+Recipes[i].name+"\n"+"🌍 Cuisine: "+Recipes[i].cuisine+" \n ⌚ Cooking_time:"+Recipes[i].cooking_time+
         " \n 🥕 Ingredients:"+Recipes[i].ingredients+"\n 📝 Instrustions:"+Recipes[i].instrustions+"\n"

    }

alert(view_recipes)
}
function ADD(){
let rename=prompt("Enter recipe name");
let recuisine=prompt("Enter cuisine type");
let reIngredients=prompt("Enter Ingredients (comma separted):");
let reinstrustions=prompt("Enter cooking instrustions :");
let recooking_time=prompt("Enter cooking_time in mimutes :");
Recipes.unshift({name:rename,cuisine:recuisine,cooking_time:recooking_time,ingredients:reIngredients,instrustions:reinstrustions})
alert("Recipe added successfully")
}
function search(){
    let recipe_name=prompt("Enter recipe name");
    for(let i=0;i<Recipes.length;i++){
if(recipe_name==Recipes[i].name){
    alert("🍳"+Recipes[i].name+"\n"+"🌍 Cuisine: "+Recipes[i].cuisine+" \n ⌚ Cooking_time:"+Recipes[i].cooking_time+
         " \n 🥕 Ingredients:"+Recipes[i].ingredients+"\n 📝 Instrustions:"+Recipes[i].instrustions)
}
    }
    

}
function randam(){
 var lunk=Math.floor (Math.random() * Recipes.length);
 alert("🍳"+Recipes[lunk].name+"\n"+"🌍 Cuisine: "+Recipes[lunk].cuisine+" \n ⌚ Cooking_time:"+Recipes[lunk].cooking_time+
         " \n 🥕 Ingredients:"+Recipes[lunk].ingredients+"\n 📝 Instrustions:"+Recipes[lunk].instrustions)
}