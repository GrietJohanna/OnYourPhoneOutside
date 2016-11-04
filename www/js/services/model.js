//ES2015 Below, don't freak out
angular.module('starter.services.model', [])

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
        constructor(name, id, { job, company, location, photo } = { job: "Employee", company: "", location: "België", photo: "person_img.jpg" }) {
            super(name, id, { photo });
            this.job = job;
            this.company = company;
            this.location = location;
            this.clubs = [];
        }
        followClub(club) {
            this.clubs.push(club);
        }
        unfollowClub(club) {
            this.clubs.splice(this.clubs.indexOf(club), 1);
        }
    }
    return Persoon;
})

.factory('Club', function(Actor) {
    class Club extends Actor {
        constructor(name, id, { photo, location, streetname } = { photo: "img/clubs/PYoga.jpg", location: "", streetname: "" }) { //set default club foto
            super(name, id, { photo });
            this.location = location;
            this.streetname = streetname;
        }
    }
    return Club;
})

.factory('Activity', function() {
    class Activity {
        constructor(name, id, { date, img, madeBy, when } = { img: "yoga1.jpg", madeBy: "" }) { //img is optioneel, date is verplicht
            this.name = name;
            this.id = id;
            this.madeBy = madeBy;
            this.when = when;
            this.photo = img;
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
});