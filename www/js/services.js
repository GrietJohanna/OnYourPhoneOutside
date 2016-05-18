//ES2015 Below, don't freak out
angular.module('starter.services', [])

.factory('Actor', function() {
  class Actor{
      constructor(name,{photo}){
        this.name = name;
        this.photo = photo;
        this.interests = [];
        this.activities = [];
        //this.myActivities = [];
      }

      addIntrest(interest){
        this.interests.push(interest);
      }
      addActiv(activity){
        this.activities.push(activity);
      }
      createActiv(activity){
        activity.madeBy = this;
        this.activities.push(activity);
      }

    }
  return Actor;
})
.factory('Persoon', function(Actor) {
  class Persoon extends Actor{
      constructor(name,{job,company,location,photo}={job:"Employee",company:"",location:"België",photo:"person_img.jpg"}){
        super(name,{photo});
        this.job = job;
        this.company = company;
        this.location = location;
        this.clubs = [];
      }
      followClub(club){
        this.clubs.push(club);
      }
    }
    return Persoon;
})
.factory('Club', function(Actor) {
  class Club extends Actor{
    constructor(name,{photo,location,streetname}={photo:"img/clubs/PYoga.jpg",location:"",streetname:""}){ //set default club foto
      super(name,{photo});
      this.location= location;
      this.streetname = streetname;
    }
  }
  return Club;
})
.factory('Activity', function() {
  class Activity{
    constructor(name, {date,img,madeBy,when}= {img:"yoga1.jpg",madeBy:""}){ //img is optioneel, date is verplicht
      this.name = name;
      this.madeBy = madeBy;
      this.when = when;
      this.photo = "img/activities/"+img;


    }
  }
  return Activity;
})
.factory('Interest', function() {
  class Interest {
      constructor(name){
        this.name = name;
      }
  }
  return Interest;    
})
.factory('Me', function(Persoon,Interest,Club,Activity) {
  //this holds our global profile info
  //its a singleton, usually obtained from our backend
  var me = new Persoon("Michael Gets",{job:"Sales Manager",company:"Gets.inc",location:"Brussel"});
  //me.changeMeta({job:"Sales"});
  
  me.addIntrest(new Interest("Bowling"));
  me.addIntrest(new Interest("Batminton"));
  me.addIntrest(new Interest("Swimming"));
  me.addIntrest(new Interest("Yoga"));
  me.addIntrest(new Interest("Movies"));
  me.addIntrest(new Interest("Wine"));

  var yogaClub = new Club("Club Yoga",{streetname:"Hopstraat 40",location:"Brussel"});
  yogaClub.addIntrest(new Interest("Yoga"));
  //yogaclub maakt een activiteit die de gebruiker kan vinden en toevoegen
  yogaClub.createActiv(new Activity("Yoga Weekend",{img:"yoga1.jpg",when: new Date(2016,4,30,10)})); //30 may
  me.addActiv(yogaClub.activities[0]);
  //kan ook zo
  var oeveryoga = new Activity("Oever Yoga",{img:"oever.jpg"});
  yogaClub.createActiv(oeveryoga);
  me.addActiv(oeveryoga);

  var Dijsberen = new Club("Deurnese Ijsberen");
  var ijsberenzwem = new Activity("Ijsberenzwem",{img:"PIjsberenzwem.jpg"});
  Dijsberen.createActiv(ijsberenzwem);
  me.addActiv(ijsberenzwem);
  me.followClub(yogaClub);

  me.createActiv(
    new Activity("Run after work",{img:"casualrun.jpg",when: new Date(2016,4,20,17,30)}
      ));










  return me;
})

.factory('Chats', function() {
  // Might use a resource here that returns a JSON array

  // Some fake testing data
  var chats = [{
    id: 0,
    name: 'Ben Sparrow',
    lastText: 'You on your way?',
    face: 'img/ben.png'
  }, {
    id: 1,
    name: 'Max Lynx',
    lastText: 'Hey, it\'s me',
    face: 'img/max.png'
  }, {
    id: 2,
    name: 'Adam Bradleyson',
    lastText: 'I should buy a boat',
    face: 'img/adam.jpg'
  }, {
    id: 3,
    name: 'Perry Governor',
    lastText: 'Look at my mukluks!',
    face: 'img/perry.png'
  }, {
    id: 4,
    name: 'Mike Harrington',
    lastText: 'This is wicked good ice cream.',
    face: 'img/mike.png'
  }];

  return {
    all: function() {
      return chats;
    },
    remove: function(chat) {
      chats.splice(chats.indexOf(chat), 1);
    },
    get: function(chatId) {
      for (var i = 0; i < chats.length; i++) {
        if (chats[i].id === parseInt(chatId)) {
          return chats[i];
        }
      }
      return null;
    }
  };
});
