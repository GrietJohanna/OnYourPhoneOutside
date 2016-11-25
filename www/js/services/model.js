//ES2015 Below, don't freak out
angular.module('starter.services.model', [])
.factory('IWorld', function(){
    class IWorld {
        constructor() {
            this.interests = [];
            this.activities = [];
            this.challenges = [];
            this.clubs =[];
            this.users = [];
        }   

    }
    return IWorld;
})
.factory('Actor', function() {
    class Actor {
        constructor(name, id, { photo }) {
            this.name = name;
            this.id = id;
            this.photo = photo;
            this.interests = [];
            this.activities = [];
            //this.myActivities = [];
        }

        addIntrest(interest) {
            this.interests.push(interest);
        }
        addActiv(activity) {
            this.activities.push(activity);
        }
        createActiv(activity) {
            activity.madeBy = this;
            this.activities.push(activity);
        }

    }
    return Actor;
})

.factory('Persoon', function(Actor) {
    class Persoon extends Actor {
        constructor(name, id, { job, company, location, photo } = { job: "Employee", company: "", location: "België", photo: "aqua-bg.jpg" }) {
            super(name, id, { photo });
            this.job = job;
            this.company = company;
            this.location = location;
            this.clubs = [];
            this.challenges = [];
        }
        followClub(club) {
            this.clubs.push(club);
        }
        unfollowClub(club) {
            this.clubs.splice(this.clubs.indexOf(club), 1);
        }
        addChallenge(challenge) {
            this.challenges.push(challenge);
        }
        getChallenge(id) {
            for (var i = this.challenges.length - 1; i >= 0; i--) {
                if (this.challenges[i].id == id) {
                    return this.challenges[i];
                }
            }

        }

        getLevel(id){
            for (var c = this.challenges.length - 1; c >= 0; c--) {
                for (var i = this.challenges[c].levels.length - 1; i >= 0; i--) {
                    if (this.challenges[c].levels[i].id == id) {
                        return this.challenges[c].levels[i];
                    }
                }
            }
        }

        getAction(id){
            for (var c = this.challenges.length - 1; c >= 0; c--) {
                for (var i = this.challenges[c].levels.length - 1; i >= 0; i--) {
                    for (var j = this.challenges[c].levels[i].actions.length - 1; j >= 0; j--) {
                        if (this.challenges[c].levels[i].actions[j].id == id) {
                            return this.challenges[c].levels[i].actions[j];
                        }
                    }
                }
            }
        }

    }
    return Persoon;
})

.factory('Club', function(Actor) {
    class Club extends Actor {
        constructor(name, id, { photo, location, streetname, description } = { photo: "img/clubs/PYoga.jpg", location: "", streetname: ""}) { //set default club foto
            super(name, id, { photo });
            this.location = location;
            this.streetname = streetname;
            this.ambassadors = [];
            this.members = [];
        }
        addMember(user){
            this.members.push(user);
        }
        addAmbassador(user, message){
            this.ambassadors.push(
                {
                    user: user,
                    message : message
                }
            );
        }
    }
    return Club;
})

.factory('Activity', function() {
    class Activity {
        constructor(name, id, { date, img, madeBy, when } = { img: "yoga1.jpg", madeBy: ""}) { //img is optioneel, date is verplicht
            this.name = name;
            this.id = id;
            this.madeBy = madeBy;
            this.when = when;
            this.photo = img;
            this.participants = [];
            this.ambassadors = [];
        }
        addParticipant(user){
            this.participants.push(user);
        }
        addAmbassador(user, message){
            this.ambassadors.push(
                {
                    user: user,
                    message : message
                }
            );
        }
    }
    return Activity;
})

.factory('Interest', function() {
    class Interest {
        constructor(name) {
            this.name = name;
        }
    }
    return Interest;
})

.factory('Challenge', function() {
    class Challenge {
        constructor(name, id, description, focus, start_date, img, levels) {
            this.name = name;
            this.id = id;
            this.description = description;
            this.focus = focus;
            this.start_date = start_date;
            this.img = img;
            this.levels = levels;
        }
        getProgress() {
            let sum = 0;
            for (let level of this.levels) {
                if (level.isComplete()) sum++;
            }
            return sum / this.levels.length;
        }
        getLabel() {
            if (this.levels.length === 0) {
                return "Play now!";
            } else {
                return this.getProgress() * 100 + "%";
            }
        }
        getPercentage() { return this.getProgress() * 100 || 0 + "%"; }

        getAction(id){
            for (var i = this.levels.length - 1; i >= 0; i--) {
                for (var j = this.levels[i].actions.length - 1; j >= 0; j--) {
                    if (this.levels[i].actions[j].id == id) {
                        return this.levels[i].actions[j];
                    }
                }
            }
        }
        getLevel(id){
            for (var i = this.levels.length - 1; i >= 0; i--) {
                if (this.levels[i].id == id) {
                    return this.levels[i];
                }
            }
        }

        getNextLevel(){
            var highest_lvl = 0;
            for (var i = this.levels.length - 1; i >= 0; i--) {
                if(!this.levels[i].isComplete()){
                    return this.levels[i];
                }
            }
            return this.levels[this.levels.length - 1];
        }
        getPlayers(){
            var players = [];
            for( var level of this.levels){
                for( var action of level.actions){
                    for( var player of action.players){
                        if(!players.includes(player)){
                            players.push(player);
                        }
                    }
                }
            }
            return players;
        }
    }
    return Challenge;
})

.factory('Level', function() {
    class Level {
        constructor(name, id, description, challenge, niveau, actions, {img} = {img:""}) { //img is optioneel, date is verplicht
            this.name = name;
            this.id = id;
            this.img = img;
            this.description = description;
            this.challenge = challenge;
            this.niveau = niveau;
            this.actions = actions;
            this.expert = {}
        }
        isComplete() {
            for (let action of this.actions) {
                if (action.isComplete()) return true;
            }
        }
        addExpert(user, message){
            this.expert.push({user:user, message:message});
        }
    }
    return Level;
})

.factory('Action', function() {
    class Action {
        constructor(id, level, name, description, timeOfDay, completed, {img}={img:""}) {
            this.id = id;
            this.level = level;
            this.img = img;
            this.name = name;
            this.description = description;
            this.timeOfDay = timeOfDay;
            this.completed = completed;
            this.players = [];
        }
        isComplete() {
            return this.completed;
        }
        complete(){this.completed = true;}
    }
    return Action;
});