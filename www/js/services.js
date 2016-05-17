//ES2015 Below, don't freak out
angular.module('starter.services', [])

.factory('Actor', function() {
  class Actor{
      constructor(name){
        this.name = name;
        this.interests = [];
        this.activities = [];
      }

      addIntrest(interest){
        this.interests.push(interest);
      }
    }
  return Actor;
})
.factory('Persoon', function(Actor) {
  class Persoon extends Actor{
      constructor(name,{job,company,location}={job:"Employee",company:"",location:"België"}){
        super(name);
        this.job = job;
        this.company = company;
        this.location = location;
      }
      
    }
    return Persoon;
})
.factory('Club', function(Actor) {
  class Club extends Actor{
    constructor(name){
      super(name);
    }
  }
  return Club;
})
.factory('Activity', function() {})
.factory('Interest', function() {
  class Interest {
      constructor(name){
        this.name = name;
      }
  }
  return Interest;    
})
.factory('Me', function(Persoon,Interest) {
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
