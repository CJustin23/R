var Rectangle = /** @class */ (function () {
    function Rectangle(width, height) {
        this.width = width;
        this.height = height;
    }
    Rectangle.prototype.getWidth = function () {
        return this.width;
    };
    Rectangle.prototype.setWidth = function (width) {
        this.width = width;
    };
    Rectangle.prototype.getHeight = function () {
        return this.height;
    };
    Rectangle.prototype.setHeight = function (height) {
        this.height = height;
    };
    Rectangle.prototype.dienTich = function () {
        return this.width * this.height;
    };
    Rectangle.prototype.chuVi = function () {
        return 2 * (this.width + this.height);
    };
    return Rectangle;
}());
var rectangle = new Rectangle(5, 10);
console.log("Chi\u1EC1u d\u00E0i: ".concat(rectangle.getHeight()));
console.log("Chi\u1EC1u r\u1ED9ng: ".concat(rectangle.getWidth()));
console.log("Di\u1EC7n t\u00EDch: ".concat(rectangle.dienTich()));
console.log("Chu vi: ".concat(rectangle.chuVi()));
rectangle.setWidth(8);
rectangle.setHeight(12);
console.log("\nSau khi cập nhật:");
console.log("Chi\u1EC1u d\u00E0i: ".concat(rectangle.getHeight()));
console.log("Chi\u1EC1u r\u1ED9ng: ".concat(rectangle.getWidth()));
console.log("Di\u1EC7n t\u00EDch: ".concat(rectangle.dienTich()));
console.log("Chu vi: ".concat(rectangle.chuVi()));
