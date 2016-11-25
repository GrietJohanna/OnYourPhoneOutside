// Ionic Starter App

// angular.module is a global place for creating, registering and retrieving Angular modules
// 'starter' is the name of this angular module example (also set in a <body> attribute in index.html)
// the 2nd parameter is an array of 'requires'
// 'starter.services' is found in services.js
// 'starter.controllers' is found in controllers.js
angular.module('starter', ['ionic','ngCordova', 'starter.controllers', 'starter.services', 'starter.services.model', 'starter.directives', 'starter.services.cordova'])

.run(function($ionicPlatform) {
    $ionicPlatform.ready(function() {
        // Hide the accessory bar by default (remove this to show the accessory bar above the keyboard
        // for form inputs)
        if (window.cordova && window.cordova.plugins && window.cordova.plugins.Keyboard) {
            cordova.plugins.Keyboard.hideKeyboardAccessoryBar(true);
            cordova.plugins.Keyboard.disableScroll(true);

        }
        if (window.StatusBar) {
            // org.apache.cordova.statusbar required
            StatusBar.styleDefault();
        }
    });
})

.config(function($stateProvider, $urlRouterProvider, $ionicConfigProvider) {

    $ionicConfigProvider.tabs.position('top');

    // Ionic uses AngularUI Router which uses the concept of states
    // Learn more here: https://github.com/angular-ui/ui-router
    // Set up the various states which the app can be in.
    // Each state's controller can be found in controllers.js
    $stateProvider
    // .state('login', {
    //     url: '/login',
    //     abstract: true,
    //     templateUrl: 'templates/login.html'
    // })
    // .state('login.tenant', {
    //     url: '/tenant',
    //     views: {
    //         'login-tenant': {
    //             templateUrl: 'templates/login-tenant.html',
    //             controller: 'LoginTenantCtrl'
    //         }
    //     }
    // })
    // .state('login.auth', {
    //     url: '/auth',
    //     view: {
    //         'login-auth': {
    //             templateUrl: 'templates/login-auth.html',
    //             controller: 'LoginAuthCtrl'
    //         }
    //     }	
        .state('login', {
            url: '/login',
            templateUrl: 'templates/login.html',
            controller: 'LoginCtrl'
        })
        // setup an abstract state for the tabs directive
        .state('tab', {
            url: '/tab',
            abstract: true,
            templateUrl: 'templates/tabs.html'
        })
        // Each tab has its own nav history stack
        .state('tab.dash', {
            url: '/dash',
            views: {
                'tab-dash': {
                    templateUrl: 'templates/tab-dash.html',
                    controller: 'DashCtrl'
                }
            }
        })
        .state('tab.chats', {
            url: '/chats',
            views: {
                'tab-chats': {
                    templateUrl: 'templates/tab-chats.html',
                    controller: 'ChatsCtrl'
                }
            }
        })
        .state('tab.activ', {
            url: '/activ',
            views: {
                'tab-activ': {
                    templateUrl: 'templates/tab-activ.html',
                    controller: 'ActivCtrl'
                }
            }
        })
        .state('tab.challenges', {
            url: '/challenges',
            views: {
                'tab-challenges': {
                    templateUrl: 'templates/tab-challenges.html',
                    controller: 'ChallengesCtrl'
                }
            }
        })
        .state('tab.account', {
            url: '/account',
            views: {
                'tab-account': {
                    templateUrl: 'templates/tab-account.html',
                    controller: 'AccountCtrl'
                }
            }
        })
        .state('tab.activ-detail', {
            url: '/activ/:activId',
            views: {
                'tab-activ': {
                    templateUrl: 'templates/details/activ-detail.html',
                    controller: 'ActivDetailCtrl'
                }
            }
        })
        .state('tab.ad-detail', {
            url: '/chats/:chatId',
            views: {
                'tab-chats': {
                    templateUrl: 'templates/details/chat-detail.html',
                    controller: 'ChatDetailCtrl'
                }
            }
        })
        .state('tab.chat-detail', {
            url: '/chats/:chatId',
            views: {
                'tab-chats': {
                    templateUrl: 'templates/details/chat-detail.html',
                    controller: 'ChatDetailCtrl'
                }
            }
        })
        .state('tab.club-detail', {
            url: '/clubs/:clubId',
            views: {
                'tab-dash': {
                    templateUrl: 'templates/details/club-detail.html',
                    controller: 'ClubDetailCtrl'
                }
            }
        })
        .state('tab.supplier-detail', {
            url: '/chats/:chatId',
            views: {
                'tab-chats': {
                    templateUrl: 'templates/details/chat-detail.html',
                    controller: 'ChatDetailCtrl'
                }
            }
        })
        .state('tab.challenge-detail', {
            url: '/challenges/:challengeId',
            views: {
                'tab-challenges': {
                    templateUrl: 'templates/details/challenge-detail.html',
                    controller: 'ChallengeDetailCtrl'
                }
            }
        })
        .state('tab.level-detail', {
            url: '/levels/:levelId',
            views: {
                'tab-challenges': {
                    templateUrl: 'templates/details/level-detail.html',
                    controller: 'LevelDetailCtrl'
                }
            }
        })
        .state('tab.action-detail', {
            url: '/actions/:actionId',
            views: {
                'tab-challenges': {
                    templateUrl: 'templates/details/action-detail.html',
                    controller: 'ActionDetailCtrl'
                }
            }
        })
        ;

    // if none of the above states are matched, use this as the fallback
    $urlRouterProvider.otherwise('/login');

});
// .run(['$rootScope', '$location', '$cookieStore', '$http',
//     function($rootScope, $location, $cookieStore, $http) {
//         // keep user logged in after page refresh
//         $rootScope.globals = $cookieStore.get('globals') || {};
//         if ($rootScope.globals.currentUser) {
//             $http.defaults.headers.common['Authorization'] = 'Basic ' + $rootScope.globals.currentUser.authdata; // jshint ignore:line
//         }

//         $rootScope.$on('$locationChangeStart', function(event, next, current) {
//             // redirect to login page if not logged in
//             if ($location.path() !== '/login' && !$rootScope.globals.currentUser) {
//                 $location.path('/login');
//             }
//         });
//     }
// ]);