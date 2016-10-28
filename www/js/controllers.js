angular.module('starter.controllers', [])

.controller('DashCtrl', function($scope, CommunityService, Club) {
        $scope.clubs = [];
        var community = CommunityService.clubs.query({ "limit": 500 }, function() {
            community.forEach(function(element) {
                var fom = "https://fom.moov-it.eu";
                this.push(new Club(element.name, { photo: fom + "" + element.picture }));
            }, $scope.clubs);
        });
    })
    .controller('ChallengesCtrl', function($scope) {
        $scope.likes = Me.interests;
    })
    .controller('ActivCtrl', function($scope, Me, Community, CommunityService, Activity, AppUser) {
        $scope.me = Me;
        $scope.time = "all";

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
    .controller('LoginCtrl', function($scope, $state) {
        $scope.login = function() {
            $state.go('tab.dash');
        }
    })

.controller('AccountCtrl', function($scope, Me, $animate, AppUser, CommunityService) {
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
        $scope.myProfile.photo = fom + "" + user.picture;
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
});