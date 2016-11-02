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
    .controller('DashCtrl', function($scope, CommunityService, Club) {
        $scope.clubs = [];
        var community = CommunityService.clubs.query({ "limit": 500 }, function() {
            community.forEach(function(element) {
                var fom = "https://fom.moov-it.eu";
                this.push(new Club(element.name, element.id, { photo: fom + "" + element.picture }));
            }, $scope.clubs);
        });
    })

.controller('ChallengesCtrl', function($scope, Me) {
    $scope.likes = Me.interests;
})

.controller('ActivCtrl', function($scope, Me, Community, CommunityService, Activity, AppUser) {
    $scope.me = Me;
    $scope.time = "future";

    $scope.getActivities = function() {
        return $scope.me.activities;
    }
    var activities = CommunityService.activities.query({ "limit": 500 }, function() {
        activities.forEach(function(element) {
            var fom = "https://fom.moov-it.eu";
            this.createActiv(new Activity(element.name, { img: fom + "" + element.picture, when: new Date(element.start_date) }));
        }, $scope.me)
        Me = $scope.me;
    });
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

.controller('ClubDetailCtrl', function($scope, $stateParams, Club, CommunityService) {
        var fom = "https://fom.moov-it.eu";
        var club = CommunityService.users.get({ id: $stateParams.clubId }, function() {
            $scope.club = new Club(club.name, club.id, { photo: fom + "" + club.picture })
        })
    })
    .controller('LoginCtrl', function($scope, $state, AuthService, $ionicPopup, CommunityService) {
        $scope.data = {};

        if (AuthService.isAuthenticated()) {
            $state.go('tab.dash', {}, { reload: true });
        }

        $scope.login = function(data) {
            AuthService.login(data.username, data.password).then(function(authenticated) {
                $state.go('tab.dash', {}, { reload: true });
                $scope.setCurrentUsername(data.username);
                CommunityService.setTenant(data.tenant);

            }, function(err) {
                var alertPopup = $ionicPopup.alert({
                    title: 'Login Failed',
                    template: 'Please check your credentials.'
                })
            });
        }

        $scope.next = function() {

        };
    })

.controller('AccountCtrl', function($scope, $state, Me, $animate, AppUser, CommunityService, AuthService) {
    $scope.myProfile = Me;
    //filter for activities, non-shared across views
    $scope.isMine = function(value, index, array) {
        return value.madeBy === Me;
    };
    $scope.unfollow = function(club) {
        Me.unfollowClub(club);
    };
    // var users = []; 
    // var communtiy = CommunityService.users.query({ "limit": 500 }, function() {
    //     user.forEach(function(element) {
    //         var fom = "https://fom.moov-it.eu";
    //         this.createActiv(new Activity(element.name, { img: fom + "" + element.picture, when: new Date(element.start_date) }));
    //     }, users)
    //     Me = $scope.myProfile;
    // });
    var fom = "https://fom.moov-it.eu";
    var user = CommunityService.users.get({ id: 31 }, function() {
        $scope.myProfile.name = user.name;
        if (user.picture !== null) {
            $scope.myProfile.photo = fom + "" + user.picture;
        }

    });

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