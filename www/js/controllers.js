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
    .controller('DashCtrl', function($scope, CommunityService, Club, django_host) {
        $scope.clubs = [];
        var community = CommunityService.clubs.query({ "limit": 500 }, function() {
            community.forEach(function(element) {
                this.push(new Club(element.name, element.id, { photo: django_host.url + "" + element.picture }));
            }, $scope.clubs);
        });
    })

.controller('ChallengesCtrl', function($scope, Me, ChallengeService, Challenge, Level, Action) {
    $scope.likes = Me.interests;
    $scope.me = Me;

    var activities = ChallengeService.fullchallenges.query({ "limit": 50 }, function() {
        activities.forEach(function(element) {
            var levels = [];
            for (var i = element.levels.length - 1; i >= 0; i--) {
                var actions = [];
                var api_level = element.levels[i];

                for (var j = api_level.actions.length - 1; j >= 0; j--) {
                    api_action = api_level.actions[j];
                    if (!!api_action.player) {
                        if (api_action.player.includes($scope.me.id)) var completed = true;
                        else var completed = false;
                    } else completed = false;
                    actions.push(new Action(api_action.id, api_level.id, api_action.name, api_action.description, api_action.timeOfDay, completed))
                }
                levels.push(new Level(api_level.name, api_level.id, api_level.description, api_level.challenge, api_level.niveau, actions))
            }
            this.addChallenge(new Challenge(element.name, element.id, element.description, element.focus, element.start_date, element.challenge_picture, levels));
        }, $scope.me)
        Me = $scope.me;
    })
})

.controller('ActivCtrl', function($scope, Me, Community, CommunityService, Activity, AppUser, django_host) {
    $scope.me = Me;
    $scope.time = "future";

    $scope.getActivities = function() {
        return $scope.me.activities;
    }
    var activities = CommunityService.activities.query({ "limit": 500 }, function() {
        activities.forEach(function(element) {
            this.createActiv(new Activity(element.name, element.id, { img: django_host.url + "" + element.picture, when: new Date(element.start_date) }));
        }, $scope.me)
        Me = $scope.me;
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

.controller('ClubDetailCtrl', function($scope, $stateParams, Club, CommunityService, django_host) {
    var club = CommunityService.clubs.get({ id: $stateParams.clubId }, function() {
        $scope.club = new Club(club.name, club.id, { photo: django_host.url + "" + club.picture })
    })
})

.controller('ActivDetailCtrl', function($scope, CommunityService, Activity, django_host, $stateParams, Persoon) {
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
    })
})

.controller('ChallengeDetailCtrl', function($scope, Me, $stateParams) {
    $scope.chal = Me.getChallenge($stateParams.challengeId);
    $scope.selected_level = { id: 1 };

    $scope.switch = function(x) {
        $scope.selected_level.id = x;
    }
})

.controller('ActionDetailCtrl', function($scope, Me, $stateParams, ChallengeService, Action) {
    $scope.action = {};
    var api_action = ChallengeService.actions.get({ id: $stateParams.actionId }, function() {
        if (!!api_action.player) {
            if (api_action.player.includes(Me.id)) var completed = true;
            else var completed = false;
        } else completed = false;
        $scope.action = new Action(api_action.id, api_action.levels[0], api_action.name, api_action.description, api_action.timeOfDay, completed)
    })

    $scope.completeAction = function(){
        //Post the player id to the endpoint!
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

    $scope.selectTenant = function(data) {
        django_host.setTenant(data.tenant)
    };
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