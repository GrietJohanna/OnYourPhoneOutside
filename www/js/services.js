//ES2015 Below, don't freak out
angular.module('starter.services', ['ngResource'])
    .constant('AUTH_EVENTS', {
        notAuthenticated: 'auth-not-authenticated',
        notAuthorized: 'auth-not-authorized'
    })

.constant('USER_ROLES', {
    admin: 'admin_role',
    public: 'public'
})

.factory('django_host', function() {
    var TENNANT = 'community';

    this.url = window.localStorage.getItem(TENNANT);
    if (!this.url) {
        this.url = 'https://fom.moov-it.eu';
    }

    var setTenant = function(subdomain) {
        // if field is not empty
        if (!subdomain || subdomain.length === 0) {
            return;
        }
        // if input is alphabetical word
        if (subdomain.match(/\w+/)) {
            var host = "https://" + subdomain + ".moov-it.eu";
            if(subdomain == "devOps"){
                host = "http://demo.moovit.eu";
            }
            window.localStorage.setItem(TENNANT, host);
            this.url = host;
        }
    }
    return {
        url: this.url,
        setTenant: setTenant
    }
})

.factory('Community', function(Persoon, Interest, Club, Activity, CommunityService, ChallengeService, Challenge,Level, Action, django_host, IWorld) {
    var global_user = new Persoon("", 5, { job: "", company: "", location: "" });
    var world = new IWorld();

    var getActivities = function (){

            var activities = CommunityService.activities.query({ "limit": 500 }, function() {
            activities.forEach(function(element) {
                this.createActiv(new Activity(element.name, element.id, { img: django_host.url + "" + element.picture, when: new Date(element.start_date) }));
            }, global_user)
        });
        return activities.$promise;
    }

    var getClubs = function(){
        var clubs = CommunityService.clubs.query({ "limit": 500 }, function() {
            clubs.forEach(function(element) {
                let this_club = new Club(element.name, element.id, { photo: django_host.url + "" + element.picture });

                this.push(this_club);
            }, world.clubs);
        });
        return clubs.$promise;
    }

    var getChallenges = function(){
        var challenges = ChallengeService.fullchallenges.query({ "limit": 50 }, function() {
            challenges.forEach(function(element) {
                var levels = [];
                for (var i = element.levels.length - 1; i >= 0; i--) {
                    var actions = [];
                    var api_level = element.levels[i];
                    for (var j = api_level.actions.length - 1; j >= 0; j--) {
                        api_action = api_level.actions[j];
                        if (!!api_action.player) {
                            if (api_action.player.includes(global_user.id)) var completed = true;
                            else var completed = false;
                        } else completed = false;
                        actions.push(new Action(api_action.id, api_level.id, api_action.name, api_action.description, api_action.timeOfDay, completed,{img : api_action.action_picture}))
                    }
                    levels.push(new Level(api_level.name, api_level.id, api_level.description, api_level.challenge, api_level.niveau, actions, {img : api_level.level_picture}))
                }
                var challenge_obj = new Challenge(element.name, element.id, element.description, element.focus, element.start_date, element.challenge_picture, levels);
                this.addChallenge(challenge_obj);
                world.challenges.push(challenge_obj);
            }, global_user)
        })
        return challenges.$promise;
    }
    //detail routes
    var getActivity = function (id){
        //     var activity = CommunityService.activities.get({ id: id }, function() {

        //     var ctor = activity.creator; 
        //     var creator = new Persoon(ctor.name, ctor.id, { 
        //         photo : django_host.url+""+ctor.picture 
        //     });
        //     if (!!activity.creator){
        //         if(world.users.includes())
        //     }

        //     $scope.activity = new Activity(activity.name, activity.id, { 
        //         img: django_host.url + "" + activity.picture, 
        //         when: new Date(activity.start_date),
        //         madeBy: creator
        //     });
        // })
    }

    var getClub = function(id){
    //     var club = CommunityService.clubs.get({ id: id }, function() {
    //     $scope.club = new Club(club.name, club.id, { photo: django_host.url + "" + club.picture })
    // });
    // return club.$promise;
    }

    var followClub = function (id){
        //you can do this with ng-resource, don't Ask me, I don't have time to figure it out right now
        var clubs = CommunityService.clubs.query({ "limit": 500 }, function() {
            clubs.forEach(function(element) {
                this.push(new Club(element.name, element.id, { photo: django_host.url + "" + element.picture }));
            }, world.clubs);
        });
        return clubs.$promise;

    }



    var activity = {
        get : getActivity
    }


    return  {
        getActivities : getActivities,
        getClubs : getClubs,
        me : global_user,
        world : world,
        getChallenges : getChallenges
    }
})

.factory('CommunityService', function($resource, django_host, $http) {

    return {
        activities: $resource(django_host.url + "/api/activity/:id", {}, {
            subscribe:{
                url: django_host.url +'/api/activity/:id/subscribe'
            }
        }),
        clubs: $resource(django_host.url + "/api/club/:id", {}, {
            subscribe:{
                url: django_host.url +'/api/club/:id/subscribe'
            }
        }),
        users: $resource(django_host.url + "/api/user/:id", {}, {}),
        me: {
            meta: $resource(django_host.url + "/api/me/meta", {}, {}),
            created: {
                activities: $resource(django_host.url + "/api/me/myactivies/", {}, {}), //faulty fix me
                clubs: $resource(django_host.url + "/api/me/myclubs/", {}, {}),
            },
            activities: $resource(django_host.url + "/api/me/activity/", {}, {}),
            club: $resource(django_host.url + "/api/me/club/", {}, {}),
        }
    }
})

.factory('ChallengeService', function($resource, django_host, $http) {

    return {
        challenges: $resource(django_host.url + "/api/challenge/:id", {}, {}),
        levels: $resource(django_host.url + "/api/level/:id", {}, {}),
        actions: $resource(django_host.url + "/api/action/:id", {}, {}),
        fullchallenges: $resource(django_host.url + "/api/fullChallenge")
    }
})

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
    var me = new Persoon("Michael Gets", 5, { job: "Sales Manager", company: "Gets.inc", location: "Brussel" });
    //me.changeMeta({job:"Sales"});

    me.addIntrest(new Interest("Bowling"));
    me.addIntrest(new Interest("Batminton"));
    me.addIntrest(new Interest("Swimming"));
    me.addIntrest(new Interest("Yoga"));
    me.addIntrest(new Interest("Movies"));
    me.addIntrest(new Interest("Wine"));
    /*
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
    */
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
})

.factory('AuthService', function($q, $http, USER_ROLES, Base64, django_host) {
    var LOCAL_TOKEN_KEY = 'yourTokenKey';
    var username = '';
    var isAuthenticated = '';
    var role = '';
    var authToken;

    function loadUserCredentials() {
        var token = window.localStorage.getItem(LOCAL_TOKEN_KEY);
        if (token) {
            useCredentials(token);
        }
    };

    function storeUserCredentials(token) {
        window.localStorage.setItem(LOCAL_TOKEN_KEY, token);
        useCredentials(token);
    };

    function useCredentials(token) {
        username = token.split('.')[0];
        isAuthenticated = true;
        authToken = token;

        if (username == 'admin') {
            role = USER_ROLES.admin;
        }

        if (username == 'user') {
            role = USER_ROLES.public;
        }
        // $http.defaults.headers.common['X-Auth-Token'] = token;
        $http.defaults.headers.common['Authorization'] = 'Basic ' + token;
        console.log(token);
    }

    function destroyUserCredentials() {
        authToken = undefined;
        username = '';
        isAuthenticated = false;
        //$http.defaults.headers.common['X-Auth-Token'] = undefined;
        $http.defaults.headers.common['Authorization'] = undefined;
        window.localStorage.removeItem(LOCAL_TOKEN_KEY);
    }

    var login = function(name, pw) {
        return $q(function(resolve, reject) {
            var authdata = Base64.encode(name + ':' + pw);
            var req = {
                method: 'GET',
                url: django_host.url + '/api/',
                headers: { 'Authorization': 'Basic ' + authdata }
            };

            $http(req)
                .then(function successCallback(response) {
                    storeUserCredentials(authdata);
                    resolve('Login success.')
                }, function errorCallback(response) {
                    reject('Login Failed');
                });

            // $http.defaults.headers.common['Authorization'] = 'Basic ' + authdata;

            // if ((name == 'admin' && pw == '1') || (name == 'user' && pw == '1')) {
            //     storeUserCredentials(name + '.yourServerToken');
            //     resolve('Login success.')
            // } else {
            //     reject('Login Failed');
            // }
        });
    };

    var logout = function() {
        destroyUserCredentials();
    }

    var isAuthorized = function(authorizedRoles) {
        if (!angular.isArray(authorizedRoles)) {
            authorizedRoles = [authorizedRoles];
        }
        return (isAuthenticated && authorizedRoles.indexOf(role) !== -1);
    }

    return {
        login: login,
        logout: logout,
        isAuthenticated: function() {
            loadUserCredentials();
            return isAuthenticated;
        },
        username: function() { return username; },
        role: function() { return role; }
    }
})

.factory('AuthInterceptor', function($rootScope, $q, AUTH_EVENTS) {
    return {
        responseError: function(response) {
            $rootScope.$broadcast({
                401: AUTH_EVENTS.notAuthenticated,
                403: AUTH_EVENTS.notAuthenticated
            }[response.status], response);
            return $q.reject(response);
        }
    }
})

.factory('Base64', function() {
    /* jshint ignore:start */

    var keyStr = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/=';

    return {
        encode: function(input) {
            var output = "";
            var chr1, chr2, chr3 = "";
            var enc1, enc2, enc3, enc4 = "";
            var i = 0;

            do {
                chr1 = input.charCodeAt(i++);
                chr2 = input.charCodeAt(i++);
                chr3 = input.charCodeAt(i++);

                enc1 = chr1 >> 2;
                enc2 = ((chr1 & 3) << 4) | (chr2 >> 4);
                enc3 = ((chr2 & 15) << 2) | (chr3 >> 6);
                enc4 = chr3 & 63;

                if (isNaN(chr2)) {
                    enc3 = enc4 = 64;
                } else if (isNaN(chr3)) {
                    enc4 = 64;
                }

                output = output +
                    keyStr.charAt(enc1) +
                    keyStr.charAt(enc2) +
                    keyStr.charAt(enc3) +
                    keyStr.charAt(enc4);
                chr1 = chr2 = chr3 = "";
                enc1 = enc2 = enc3 = enc4 = "";
            } while (i < input.length);

            return output;
        },

        decode: function(input) {
            var output = "";
            var chr1, chr2, chr3 = "";
            var enc1, enc2, enc3, enc4 = "";
            var i = 0;

            // remove all characters that are not A-Z, a-z, 0-9, +, /, or =
            var base64test = /[^A-Za-z0-9\+\/\=]/g;
            if (base64test.exec(input)) {
                window.alert("There were invalid base64 characters in the input text.\n" +
                    "Valid base64 characters are A-Z, a-z, 0-9, '+', '/',and '='\n" +
                    "Expect errors in decoding.");
            }
            input = input.replace(/[^A-Za-z0-9\+\/\=]/g, "");

            do {
                enc1 = keyStr.indexOf(input.charAt(i++));
                enc2 = keyStr.indexOf(input.charAt(i++));
                enc3 = keyStr.indexOf(input.charAt(i++));
                enc4 = keyStr.indexOf(input.charAt(i++));

                chr1 = (enc1 << 2) | (enc2 >> 4);
                chr2 = ((enc2 & 15) << 4) | (enc3 >> 2);
                chr3 = ((enc3 & 3) << 6) | enc4;

                output = output + String.fromCharCode(chr1);

                if (enc3 != 64) {
                    output = output + String.fromCharCode(chr2);
                }
                if (enc4 != 64) {
                    output = output + String.fromCharCode(chr3);
                }

                chr1 = chr2 = chr3 = "";
                enc1 = enc2 = enc3 = enc4 = "";

            } while (i < input.length);

            return output;
        }
    };

    /* jshint ignore:end */
})

.config(function($httpProvider) {
    $httpProvider.interceptors.push('AuthInterceptor');
})





;