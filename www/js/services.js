//ES2015 Below, don't freak out
angular.module('starter.services', ['ngResource'])

.factory('Actor', function() {
        class Actor {
            constructor(name, { photo }) {
                this.name = name;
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
            constructor(name, { job, company, location, photo } = { job: "Employee", company: "", location: "België", photo: "person_img.jpg" }) {
                super(name, { photo });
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
            constructor(name, { photo, location, streetname } = { photo: "img/clubs/PYoga.jpg", location: "", streetname: "" }) { //set default club foto
                super(name, { photo });
                this.location = location;
                this.streetname = streetname;
            }
        }
        return Club;
    })
    .factory('Activity', function() {
        class Activity {
            constructor(name, { date, img, madeBy, when } = { img: "yoga1.jpg", madeBy: "" }) { //img is optioneel, date is verplicht
                this.name = name;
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
    })
    .factory('Community', function(Persoon, Interest, Club, Activity, CommunityService) {


        var me = new Persoon("Michael Gets", { job: "Sales Manager", company: "Gets.inc", location: "Brussel" });
        //$scope.savedLoadouts= planetsails.loadout.query({"limit":500});
        var activities = CommunityService.activities.query({ "limit": 500 }, function() {
            activities.forEach(function(element) {
                var fom = "https://fom.moov-it.eu";
                this.addActiv(new Activity(element.name, { img: fom + "" + element.picture, when: new Date(element.start_date) }));
            }, me)
        });
        return me;

    })
    .factory('CommunityService', function($resource) {
        var host = "http://localhost:1337";
        return {
            activities: $resource(host + "/activity/:id", {}, {}),
            clubs: $resource(host + "/club/:id", {}, {}),
            users: $resource(host + "/user/:id", {}, {})
        }
    })
    .factory('ActivityService', function(Activity, CommunityService) {
        var activities = [];
        var community = CommunityService.activities.query({ "limit": 500 }, function() {
            community.forEach(function(element) {
                var fom = "https://fom.moov-it.eu";
                this.push(new Activity(element.name, { img: fom + "" + element.picture, when: new Date(element.start_date) }));
            }, activities)
        });
        return activities;
    })
    .factory('ClubService', function(Club, CommunityService) {
        var clubs = [];
        var community = CommunityService.activities.query({ "limit": 500 }, function() {
            community.forEach(function(element) {
                var fom = "https://fom.moov-it.eu";
                this.push(new Club(element.name, { photo: element.picture }));
            }, clubs)
        });
        return clubs;
    })
    .factory('UserService', function(User, CommunityService) {})

    .factory('PersoonRepo', function() {
        var personen = [];
        return personen;
    })
    .factory('AppUser', function(Persoon, Interest, Club, Activity) {
        var usr = new Persoon("Notl Oggedin", { job: "Sales Manager", company: "Gets.inc", location: "Brussel" });

        return {
            user: usr
        }
    })
    .factory('Me', function(Persoon, Interest, Club, Activity) {
        //this holds our global profile info
        //its a singleton, usually obtained from our backend
        var me = new Persoon("Michael Gets", { job: "Sales Manager", company: "Gets.inc", location: "Brussel" });
        //me.changeMeta({job:"Sales"});

        me.addIntrest(new Interest("Bowling"));
        me.addIntrest(new Interest("Batminton"));
        me.addIntrest(new Interest("Swimming"));
        me.addIntrest(new Interest("Yoga"));
        me.addIntrest(new Interest("Movies"));
        me.addIntrest(new Interest("Wine"));

        var yogaClub = new Club("Club Yoga", { streetname: "Hopstraat 40", location: "Brussel", photo: "img/clubs/PYoga.jpg" });
        yogaClub.addIntrest(new Interest("Yoga"));
        //yogaclub maakt een activiteit die de gebruiker kan vinden en toevoegen
        yogaClub.createActiv(new Activity("Yoga Weekend", { img: "img/activities/yoga1.jpg", when: new Date(2016, 4, 30, 10) })); //30 may
        me.addActiv(yogaClub.activities[0]);
        //kan ook zo
        var oeveryoga = new Activity("Oever Yoga", { img: "img/activities/oever.jpg", when: new Date(2016, 4, 15, 14) });
        yogaClub.createActiv(oeveryoga);
        me.addActiv(oeveryoga);

        var Dijsberen = new Club("Deurnese Ijsberen", { photo: "img/activities/PIjsberenzwem.jpg", streetname: "Unitaslaan", location: "Antwerpen" });
        Dijsberen.addIntrest(new Interest("Swimming"));
        var ijsberenzwem = new Activity("Ijsberenzwem", { img: "img/activities/PIjsberenzwem.jpg", when: new Date(2016, 2, 13, 20) });
        Dijsberen.createActiv(ijsberenzwem);
        me.addActiv(ijsberenzwem);
        me.followClub(yogaClub);
        me.followClub(Dijsberen);

        me.createActiv(
            new Activity("Run after work", { img: "img/activities/casualrun.jpg", when: new Date(2016, 4, 20, 17, 30) }));
        return me;
    })

.factory('Chats', function() {
    // Might use a resource here that returns a JSON array

    // Some fake testing data
    var chats = [{
        id: 0,
        name: 'Club Yoga',
        lastText: 'You have been invited to join an activity',
        body: `
        Beste,
        Elk jaar houden onze collegas bij de Deurnese Ijsberen een nieuwjaarsduik.
        Graag zouden wij u ook uitnodigen op deze gezellige en gezonde activiteit
        Met vriendelijke groeten,`,
        detailPic: 'img/adam.jpg',
        face: 'img/activities/PIjsberenzwem.jpg'
    }, {
        id: 1,
        name: 'Club Yoga',
        lastText: 'Your club has a new activity',
        face: 'img/clubs/PYoga.jpg',
        body: `
        Beste,
        Elk jaar houden onze collegas bij de Deurnese Ijsberen een nieuwjaarsduik.
        Graag zouden wij u ook uitnodigen op deze gezellige en gezonde activiteit
        Met vriendelijke groeten,`,
        detailPic: 'img/max.png',
    }, {
        id: 2,
        name: 'Adam Bradleyson - Club Yoga',
        lastText: 'There is a message form your ambassador',
        face: 'img/assets/sms_f.jpg',
        body: `
        Beste,
        Voortaan heeft uw lidmaadschap recht op gratis gebruik van de water automaten in onze faciliteiten.
        U hoeft hiervoor niets te doen, om water te verkrijgen hoeft u slechts uw lidkaart te schannen aan onze nieuwe automaten.
        Veel plezier,`,
        detailPic: 'img/mike.png',
    }, {
        id: 3,
        name: 'Perry Governor',
        lastText: 'You have been invited to join an activity',
        face: 'img/activities/yoga1.jpg',
        body: `
        Beste,
        Elk jaar houden onze collegas bij de Deurnese Ijsberen een nieuwjaarsduik.
        Graag zouden wij u ook uitnodigen op deze gezellige en gezonde activiteit
        Met vriendelijke groeten,`,
        detailPic: 'img/perry.png',
    }, {
        id: 4,
        name: 'Deurnese Ijsberen',
        lastText: 'You have been invited to join an activity',
        face: 'img/activities/PIjsberenzwem.jpg',
        body: `
        Beste,
        Elk jaar houden wij een nieuwjaarsduik.
        Graag zouden wij u ook uitnodigen op deze gezellige en gezonde activiteit
        Met vriendelijke groeten,`,
        detailPic: 'img/mike.png',
    }, {
        id: 5,
        name: 'Deurnese Ijsberen',
        lastText: 'There is a message form your ambassador',
        face: 'img/assets/sms_f.jpg',
        body: `
        Beste,
        Onze jaarlijkse nieuwjaarsduik komt er weer aan.
        Zoals u weet is dit een hoogtepunt voor onze organisatie.
        Graag zouden wij u ook uitnodigen op deze gezellige en gezonde activiteit
        Met vriendelijke groeten,`,
        detailPic: 'img/perry.png',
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