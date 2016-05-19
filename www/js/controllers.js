angular.module('starter.controllers', [])

.controller('DashCtrl', function($scope) {})
.controller('ChallengesCtrl', function($scope,Me) {
  $scope.likes = Me.interests;
})
.controller('ActivCtrl', function($scope,Me) {
  $scope.activities = Me.activities;
  $scope.time= "all";

  $scope.filterTime =function(value, index, array){
    console.log($scope.time);
    var sel = $scope.time;
    if( sel != "future" && sel !="past" ) return true;
    if( sel == "future") {
      return (value.when > new Date());
    }
    if( sel == "past") {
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

.controller('AccountCtrl', function($scope,Me,$animate) {
  $scope.myProfile = Me;
  //filter for activities, non-shared across views
  $scope.isMine =function(value, index, array){
    return value.madeBy === Me;
  };
  $scope.unfollow = function(club) {
    Me.unfollowClub(club);
  };
});
