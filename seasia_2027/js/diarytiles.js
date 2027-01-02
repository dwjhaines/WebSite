var app = angular.module('diaryApp',[]);
app.controller('tileController', function() {
    var weeks=[
        {
            link:'https://photos.app.goo.gl/EHCkJEW51qgu1KQJ8',
            image:'images/part1-tile.jpg',
            title:'1. New Year',
            category: ['photos']
        },
        {
            link:'',
            image:'images/part2-tile.jpg',
            title:'2. The Similans',
            category: ['photos']
        },
				{
            link:'part1.html',
            image:'images/part1-tile.jpg',
            title:'1. New Year at the Beach',
            category: ['diary']
        },
				{
            link:'part2.html',
            image:'images/part2-tile.jpg',
            title:'2. The Similans',
            category: ['diary']
        }
    ]
    this.weeks=weeks;
});

