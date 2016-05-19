//ES2015 Below, don't freak out
angular.module('starter.directives', [])
  .directive('rotatePicture', function ($timeout,$location) {
    return {
      restrict: 'A',
      link: function postLink(scope, element, attrs) {
        console.log(element);
        //scope.anim = "rotate-picture";
        scope.animate = function(){
          scope.anim = "rotate-picture";
          $timeout(function() {
            scope.anim="";
            $location.path(attrs.rotatePicture);
          }, 1000); //corresponds with css anim time

        }

      }
    };
  });

