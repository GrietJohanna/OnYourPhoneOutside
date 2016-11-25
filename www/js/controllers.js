angular.module('starter.controllers', [])
    .controller('AppCtrl', function($rootScope, $state, $scope, $ionicPopup, AuthService, AUTH_EVENTS) {
        $scope.username = AuthService.username();

        $scope.$on(AUTH_EVENTS.notAuthorized, function(event) {
            var alertPopup = $ionicPopup.alert({
                title: 'Unauthorized',
                template: 'You are not allowed to acces this resource.'
            })
        });
        $scope.$on(AUTH_EVENTS.notAuthenticated, function(event) {
            AuthService.logout();
            $state.go('login');
            var alertPopup = $ionicPopup.alert({
                title: 'Session lost',
                template: 'Sorry, you have you log in again.'
            })
        });

        $rootScope.setCurrentUsername = function(name) {
            $scope.username = name;
        }
    })
.controller('DashCtrl', function($scope,Community) {
    $scope.clubs = [];
    Community.getClubs().then(function(){
        $scope.clubs = Community.world.clubs;
    });
})

.controller('ChallengesCtrl', function($scope, Me, ChallengeService, Challenge, Level, Action, Community) {
    $scope.likes = Me.interests;
    
    Community.getChallenges().then(function(){
        $scope.me = Community.me;
    })
})

.controller('ActivCtrl', function($scope, Community) {
    $scope.time = "future";

    Community.getActivities().then(function(){
        $scope.me = Community.me;
    });

    $scope.filterTime = function(value, index, array) {
        // console.log($scope.time);
        var sel = $scope.time;
        if (sel != "future" && sel != "past") return true;
        if (sel == "future") {
            return (value.when > new Date());
        }
        if (sel == "past") {
            return (value.when < new Date());
        }
    };
})

.controller('ChatsCtrl', function($scope, Chats) {
    // With the new view caching in Ionic, Controllers are only called
    // when they are recreated or on app start, instead of every page change.
    // To listen for when this page is active (for example, to refresh data),
    // listen for the $ionicView.enter event:
    //
    //$scope.$on('$ionicView.enter', function(e) {
    //});

    $scope.chats = Chats.all();
    $scope.remove = function(chat) {
        Chats.remove(chat);
    };
})

.controller('ChatDetailCtrl', function($scope, $stateParams, Chats) {
    $scope.chat = Chats.get($stateParams.chatId);
})

.controller('ClubDetailCtrl', function($scope, $stateParams, Club, CommunityService, django_host, Persoon) {
    var club = CommunityService.clubs.get({ id: $stateParams.clubId }, function() {
        $scope.club = new Club(club.name, club.id, { photo: django_host.url + "" + club.picture })
                for(let p of club.participants){
                    $scope.club.addMember( new Persoon(p.name, p.id, { photo: django_host.url + "" + p.picture}))
                }
                for(let a of club.ambassadors){
                    $scope.club.addAmbassador( new Persoon(a.user.name, a.user.id, { photo: django_host.url + "" + a.user.picture}),a.message);
                }
                //if not exists add to world repo
    })

    $scope.subscribe = function(){
        // club.subscribe
        CommunityService.clubs.subscribe({ id: $stateParams.clubId }, function(){
             $scope.club = new Club(club.name, club.id, { photo: django_host.url + "" + club.picture })
        })
    }
    
})

.controller('ActivDetailCtrl', function($scope, CommunityService, Activity, django_host, $stateParams, Persoon, Calendar) {
    var activity = CommunityService.activities.get({ id: $stateParams.activId }, function() {
        var ctor = activity.creator; 
        var creator = new Persoon(ctor.name, ctor.id, { 
            photo : django_host.url+""+ctor.picture 
        });

        $scope.activity = new Activity(activity.name, activity.id, { 
            img: django_host.url + "" + activity.picture, 
            when: new Date(activity.start_date),
            madeBy: creator
        });
        for (user of activity.participants){
            $scope.activity.addParticipant(
                 new Persoon(user.name, user.id, { photo: django_host.url + "" + user.picture})
            )
        }
    })
    $scope.subscribe = function(){
        CommunityService.activities.subscribe({ id: $stateParams.activId }, function(){
             $scope.activity = new Activity(activity.name, activity.id, { 
            img: django_host.url + "" + activity.picture, 
            when: new Date(activity.start_date),
            madeBy: creator
        });
        })
    }

    $scope.addToCalendar = function(){
        Calendar.createEvent();
        console.log('controller launch calendar');
    }
})

.controller('ChallengeDetailCtrl', function($scope, Me, $stateParams,Community) {
    $scope.chal = Community.me.getChallenge($stateParams.challengeId);
    $scope.selected_level = { id: 1 };

    $scope.switch = function(x) {
        $scope.selected_level.id = x;
    }
})

.controller('LevelDetailCtrl', function($scope, Me, $stateParams,Community) {
    $scope.level = Community.me.getLevel ($stateParams.levelId);
})

.controller('ActionDetailCtrl', function($scope, Me, $stateParams, ChallengeService, Action, Community) {
    $scope.action = {};
    $scope.action = Community.me.getAction($stateParams.actionId);
    // var api_action = ChallengeService.actions.get({ id: $stateParams.actionId }, function() {
    //     if (!!api_action.player) {
    //         if (api_action.player.includes(Me.id)) var completed = true;
    //         else var completed = false;
    //     } else completed = false;
    //     $scope.action = new Action(api_action.id, api_action.levels[0], api_action.name, api_action.description, api_action.timeOfDay, completed)
    // })

    $scope.completeAction = function(){
        //Post the player id to the endpoint!
        //do it in a service duh
        $scope.action.complete();
    }


})

.controller('LoginCtrl', function($scope, $state, AuthService, $ionicPopup, CommunityService, django_host) {
    $scope.data = {};

    if (AuthService.isAuthenticated()) {
        $state.go('tab.dash', {}, { reload: true });
    }

    $scope.login = function(data) {
        django_host.setTenant(data.tenant);
        AuthService.login(data.username, data.password).then(function(authenticated) {
            $state.go('tab.dash', {}, { reload: true });
            $scope.setCurrentUsername(data.username);
        }, function(err) {
            var alertPopup = $ionicPopup.alert({
                title: 'Login Failed',
                template: 'Please check your credentials.'
            })
        });
    }
})

.controller('AccountCtrl', function($scope, $state, Me, $animate, AppUser, CommunityService, AuthService, django_host, Persoon, Club, Activity) {
    $scope.myProfile = Me;
    $scope.OwnedClubs = [];
    //filter for activities, non-shared across views
    $scope.isMine = function(value, index, array) {
        return value.madeBy === Me;
    };
    $scope.unfollow = function(club) {
        Me.unfollowClub(club);
    };
    var userArray = CommunityService.me.meta.query({ "limit": 1 }, function() {
        var user = userArray[0];
        $scope.myProfile.name = user.first_name + " " + user.last_name;
        $scope.myProfile.job = user.department;
        $scope.myProfile.id = user.id;
        if (user.picture !== null) {
            $scope.myProfile.photo = django_host.url + "" + user.picture;
        }
        getMyStuff(user.id);
    });

    function getMyStuff(id) {
        var createdActivities = CommunityService.me.created.activities.query({ "limit": 500 }, function() {
            createdActivities.forEach(function(element) {
                this.createActiv(new Activity(element.name, element.id, { img: django_host.url + "" + element.picture, when: new Date(element.start_date) }));
            }, $scope.myProfile)
            Me = $scope.myProfile;
        });

        var activities = CommunityService.me.activities.query({ "limit": 500 }, function() {
            activities.forEach(function(element) {
                this.addActiv(new Activity(element.name, element.id, { img: django_host.url + "" + element.picture, when: new Date(element.start_date) }));
            }, $scope.myProfile)
            Me = $scope.myProfile;
        });

        var createdClubs = CommunityService.me.created.clubs.query({ "limit": 500 }, function() {
            createdClubs.forEach(function(element) {
                this.push(new Club(element.name, element.id, { photo: django_host.url + "" + element.picture }));
            }, $scope.OwnedClubs)
        });

    }
    // CommunityService.me().then(
    //     function(response){

    //         $scope.myProfile.name = new Persoon();
    //             //name,id, { job, company, location, photo }
    //     },
    //     function(){}
    // );

    $scope.filterTime = function(value, index, array) {
        console.log($scope.time);
        var sel = $scope.time;
        if (sel != "future" && sel != "past") return true;
        if (sel == "future") {
            return (value.when > new Date());
        }
        if (sel == "past") {
            return (value.when < new Date());
        }
    };

    $scope.logout = function() {
        AuthService.logout();
        $state.go('login');
    }

});