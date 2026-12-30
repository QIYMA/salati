(function (global, factory) {
    typeof exports === 'object' && typeof module !== 'undefined' ? factory(exports) :
    typeof define === 'function' && define.amd ? define(['exports'], factory) :
    (global = typeof globalThis !== 'undefined' ? globalThis : global || self, factory(global.TWEEN = {}));
})(this, (function (exports) { 'use strict';

    /**
     * The Ease class provides a collection of easing functions for use with tween.js.
     */
    var Easing = Object.freeze({
        Linear: Object.freeze({
            None: function (amount) {
                return amount;
            },
            In: function (amount) {
                return amount;
            },
            Out: function (amount) {
                return amount;
            },
            InOut: function (amount) {
                return amount;
            },
        }),
        Quadratic: Object.freeze({
            In: function (amount) {
                return amount * amount;
            },
            Out: function (amount) {
                return amount * (2 - amount);
            },
            InOut: function (amount) {
                if ((amount *= 2) < 1) {
                    return 0.5 * amount * amount;
                }
                return -0.5 * (--amount * (amount - 2) - 1);
            },
        }),
        Cubic: Object.freeze({
            In: function (amount) {
                return amount * amount * amount;
            },
            Out: function (amount) {
                return --amount * amount * amount + 1;
            },
            InOut: function (amount) {
                if ((amount *= 2) < 1) {
                    return 0.5 * amount * amount * amount;
                }
                return 0.5 * ((amount -= 2) * amount * amount + 2);
            },
        }),
        Quartic: Object.freeze({
            In: function (amount) {
                return amount * amount * amount * amount;
            },
            Out: function (amount) {
                return 1 - --amount * amount * amount * amount;
            },
            InOut: function (amount) {
                if ((amount *= 2) < 1) {
                    return 0.5 * amount * amount * amount * amount;
                }
                return -0.5 * ((amount -= 2) * amount * amount * amount - 2);
            },
        }),
        Quintic: Object.freeze({
            In: function (amount) {
                return amount * amount * amount * amount * amount;
            },
            Out: function (amount) {
                return --amount * amount * amount * amount * amount + 1;
            },
            InOut: function (amount) {
                if ((amount *= 2) < 1) {
                    return 0.5 * amount * amount * amount * amount * amount;
                }
                return 0.5 * ((amount -= 2) * amount * amount * amount * amount + 2);
            },
        }),
        Sinusoidal: Object.freeze({
            In: function (amount) {
                return 1 - Math.sin(((1.0 - amount) * Math.PI) / 2);
            },
            Out: function (amount) {
                return Math.sin((amount * Math.PI) / 2);
            },
            InOut: function (amount) {
                return 0.5 * (1 - Math.sin(Math.PI * (0.5 - amount)));
            },
        }),
        Exponential: Object.freeze({
            In: function (amount) {
                return amount === 0 ? 0 : Math.pow(1024, amount - 1);
            },
            Out: function (amount) {
                return amount === 1 ? 1 : 1 - Math.pow(2, -10 * amount);
            },
            InOut: function (amount) {
                if (amount === 0) {
                    return 0;
                }
                if (amount === 1) {
                    return 1;
                }
                if ((amount *= 2) < 1) {
                    return 0.5 * Math.pow(1024, amount - 1);
                }
                return 0.5 * (-Math.pow(2, -10 * (amount - 1)) + 2);
            },
        }),
        Circular: Object.freeze({
            In: function (amount) {
                return 1 - Math.sqrt(1 - amount * amount);
            },
            Out: function (amount) {
                return Math.sqrt(1 - --amount * amount);
            },
            InOut: function (amount) {
                if ((amount *= 2) < 1) {
                    return -0.5 * (Math.sqrt(1 - amount * amount) - 1);
                }
                return 0.5 * (Math.sqrt(1 - (amount -= 2) * amount) + 1);
            },
        }),
        Elastic: Object.freeze({
            In: function (amount) {
                if (amount === 0) {
                    return 0;
                }
                if (amount === 1) {
                    return 1;
                }
                return -Math.pow(2, 10 * (amount - 1)) * Math.sin((amount - 1.1) * 5 * Math.PI);
            },
            Out: function (amount) {
                if (amount === 0) {
                    return 0;
                }
                if (amount === 1) {
                    return 1;
                }
                return Math.pow(2, -10 * amount) * Math.sin((amount - 0.1) * 5 * Math.PI) + 1;
            },
            InOut: function (amount) {
                if (amount === 0) {
                    return 0;
                }
                if (amount === 1) {
                    return 1;
                }
                amount *= 2;
                if (amount < 1) {
                    return -0.5 * Math.pow(2, 10 * (amount - 1)) * Math.sin((amount - 1.1) * 5 * Math.PI);
                }
                return 0.5 * Math.pow(2, -10 * (amount - 1)) * Math.sin((amount - 1.1) * 5 * Math.PI) + 1;
            },
        }),
        Back: Object.freeze({
            In: function (amount) {
                var s = 1.70158;
                return amount === 1 ? 1 : amount * amount * ((s + 1) * amount - s);
            },
            Out: function (amount) {
                var s = 1.70158;
                return amount === 0 ? 0 : --amount * amount * ((s + 1) * amount + s) + 1;
            },
            InOut: function (amount) {
                var s = 1.70158 * 1.525;
                if ((amount *= 2) < 1) {
                    return 0.5 * (amount * amount * ((s + 1) * amount - s));
                }
                return 0.5 * ((amount -= 2) * amount * ((s + 1) * amount + s) + 2);
            },
        }),
        Bounce: Object.freeze({
            In: function (amount) {
                return 1 - Easing.Bounce.Out(1 - amount);
            },
            Out: function (amount) {
                if (amount < 1 / 2.75) {
                    return 7.5625 * amount * amount;
                }
                else if (amount < 2 / 2.75) {
                    return 7.5625 * (amount -= 1.5 / 2.75) * amount + 0.75;
                }
                else if (amount < 2.5 / 2.75) {
                    return 7.5625 * (amount -= 2.25 / 2.75) * amount + 0.9375;
                }
                else {
                    return 7.5625 * (amount -= 2.625 / 2.75) * amount + 0.984375;
                }
            },
            InOut: function (amount) {
                if (amount < 0.5) {
                    return Easing.Bounce.In(amount * 2) * 0.5;
                }
                return Easing.Bounce.Out(amount * 2 - 1) * 0.5 + 0.5;
            },
        }),
        generatePow: function (power) {
            if (power === void 0) { power = 4; }
            power = power < Number.EPSILON ? Number.EPSILON : power;
            power = power > 10000 ? 10000 : power;
            return {
                In: function (amount) {
                    return Math.pow(amount, power);
                },
                Out: function (amount) {
                    return 1 - Math.pow((1 - amount), power);
                },
                InOut: function (amount) {
                    if (amount < 0.5) {
                        return Math.pow((amount * 2), power) / 2;
                    }
                    return (1 - Math.pow((2 - amount * 2), power)) / 2 + 0.5;
                },
            };
        },
    });

    var now = function () { return performance.now(); };

    /**
     * Controlling groups of tweens
     *
     * Using the TWEEN singleton to manage your tweens can cause issues in large apps with many components.
     * In these cases, you may want to create your own smaller groups of tween
     */
    var Group = /** @class */ (function () {
        function Group() {
            var tweens = [];
            for (var _i = 0; _i < arguments.length; _i++) {
                tweens[_i] = arguments[_i];
            }
            this._tweens = {};
            this._tweensAddedDuringUpdate = {};
            this.add.apply(this, tweens);
        }
        Group.prototype.getAll = function () {
            var _this = this;
            return Object.keys(this._tweens).map(function (tweenId) { return _this._tweens[tweenId]; });
        };
        Group.prototype.removeAll = function () {
            this._tweens = {};
        };
        Group.prototype.add = function () {
            var _a;
            var tweens = [];
            for (var _i = 0; _i < arguments.length; _i++) {
                tweens[_i] = arguments[_i];
            }
            for (var _b = 0, tweens_1 = tweens; _b < tweens_1.length; _b++) {
                var tween = tweens_1[_b];
                // Remove from any other group first, a tween can only be in one group at a time.
                // @ts-expect-error library internal access
                (_a = tween._group) === null || _a === void 0 ? void 0 : _a.remove(tween);
                // @ts-expect-error library internal access
                tween._group = this;
                this._tweens[tween.getId()] = tween;
                this._tweensAddedDuringUpdate[tween.getId()] = tween;
            }
        };
        Group.prototype.remove = function () {
            var tweens = [];
            for (var _i = 0; _i < arguments.length; _i++) {
                tweens[_i] = arguments[_i];
            }
            for (var _a = 0, tweens_2 = tweens; _a < tweens_2.length; _a++) {
                var tween = tweens_2[_a];
                // @ts-expect-error library internal access
                tween._group = undefined;
                delete this._tweens[tween.getId()];
                delete this._tweensAddedDuringUpdate[tween.getId()];
            }
        };
        /** Return true if all tweens in the group are not paused or playing. */
        Group.prototype.allStopped = function () {
            return this.getAll().every(function (tween) { return !tween.isPlaying(); });
        };
        Group.prototype.update = function (time, preserve) {
            if (time === void 0) { time = now(); }
            if (preserve === void 0) { preserve = true; }
            var tweenIds = Object.keys(this._tweens);
            if (tweenIds.length === 0)
                return;
            // Tweens are updated in "batches". If you add a new tween during an
            // update, then the new tween will be updated in the next batch.
            // If you remove a tween during an update, it may or may not be updated.
            // However, if the removed tween was added during the current batch,
            // then it will not be updated.
            while (tweenIds.length > 0) {
                this._tweensAddedDuringUpdate = {};
                for (var i = 0; i < tweenIds.length; i++) {
                    var tween = this._tweens[tweenIds[i]];
                    var autoStart = !preserve;
                    if (tween && tween.update(time, autoStart) === false && !preserve)
                        this.remove(tween);
                }
                tweenIds = Object.keys(this._tweensAddedDuringUpdate);
            }
        };
        return Group;
    }());

    /**
     *
     */
    var Interpolation = {
        Linear: function (v, k) {
            var m = v.length - 1;
            var f = m * k;
            var i = Math.floor(f);
            var fn = Interpolation.Utils.Linear;
            if (k < 0) {
                return fn(v[0], v[1], f);
            }
            if (k > 1) {
                return fn(v[m], v[m - 1], m - f);
            }
            return fn(v[i], v[i + 1 > m ? m : i + 1], f - i);
        },
        Bezier: function (v, k) {
            var b = 0;
            var n = v.length - 1;
            var pw = Math.pow;
            var bn = Interpolation.Utils.Bernstein;
            for (var i = 0; i <= n; i++) {
                b += pw(1 - k, n - i) * pw(k, i) * v[i] * bn(n, i);
            }
            return b;
        },
        CatmullRom: function (v, k) {
            var m = v.length - 1;
            var f = m * k;
            var i = Math.floor(f);
            var fn = Interpolation.Utils.CatmullRom;
            if (v[0] === v[m]) {
                if (k < 0) {
                    i = Math.floor((f = m * (1 + k)));
                }
                return fn(v[(i - 1 + m) % m], v[i], v[(i + 1) % m], v[(i + 2) % m], f - i);
            }
            else {
                if (k < 0) {
                    return v[0] - (fn(v[0], v[0], v[1], v[1], -f) - v[0]);
                }
                if (k > 1) {
                    return v[m] - (fn(v[m], v[m], v[m - 1], v[m - 1], f - m) - v[m]);
                }
                return fn(v[i ? i - 1 : 0], v[i], v[m < i + 1 ? m : i + 1], v[m < i + 2 ? m : i + 2], f - i);
            }
        },
        Utils: {
            Linear: function (p0, p1, t) {
                return (p1 - p0) * t + p0;
            },
            Bernstein: function (n, i) {
                var fc = Interpolation.Utils.Factorial;
                return fc(n) / fc(i) / fc(n - i);
            },
            Factorial: (function () {
                var a = [1];
                return function (n) {
                    var s = 1;
                    if (a[n]) {
                        return a[n];
                    }
                    for (var i = n; i > 1; i--) {
                        s *= i;
                    }
                    a[n] = s;
                    return s;
                };
            })(),
            CatmullRom: function (p0, p1, p2, p3, t) {
                var v0 = (p2 - p0) * 0.5;
                var v1 = (p3 - p1) * 0.5;
                var t2 = t * t;
                var t3 = t * t2;
                return (2 * p1 - 2 * p2 + v0 + v1) * t3 + (-3 * p1 + 3 * p2 - 2 * v0 - v1) * t2 + v0 * t + p1;
            },
        },
    };

    /**
     * Utils
     */
    var Sequence = /** @class */ (function () {
        function Sequence() {
        }
        Sequence.nextId = function () {
            return Sequence._nextId++;
        };
        Sequence._nextId = 0;
        return Sequence;
    }());

    var mainGroup = new Group();

    /**
     * Tween.js - Licensed under the MIT license
     * https://github.com/tweenjs/tween.js
     * ----------------------------------------------
     *
     * See https://github.com/tweenjs/tween.js/graphs/contributors for the full list of contributors.
     * Thank you all, you're awesome!
     */
    var Tween = /** @class */ (function () {
        function Tween(object, group) {
            this._isPaused = false;
            this._pauseStart = 0;
            this._valuesStart = {};
            this._valuesEnd = {};
            this._valuesStartRepeat = {};
            this._duration = 1000;
            this._isDynamic = false;
            this._initialRepeat = 0;
            this._repeat = 0;
            this._yoyo = false;
            this._isPlaying = false;
            this._reversed = false;
            this._delayTime = 0;
            this._startTime = 0;
            this._easingFunction = Easing.Linear.None;
            this._interpolationFunction = Interpolation.Linear;
            // eslint-disable-next-line
            this._chainedTweens = [];
            this._onStartCallbackFired = false;
            this._onEveryStartCallbackFired = false;
            this._id = Sequence.nextId();
            this._isChainStopped = false;
            this._propertiesAreSetUp = false;
            this._goToEnd = false;
            this._object = object;
            if (typeof group === 'object') {
                this._group = group;
                group.add(this);
            }
            // Use "true" to restore old behavior (will be removed in future release).
            else if (group === true) {
                this._group = mainGroup;
                mainGroup.add(this);
            }
        }
        Tween.prototype.getId = function () {
            return this._id;
        };
        Tween.prototype.isPlaying = function () {
            return this._isPlaying;
        };
        Tween.prototype.isPaused = function () {
            return this._isPaused;
        };
        Tween.prototype.getDuration = function () {
            return this._duration;
        };
        Tween.prototype.to = function (target, duration) {
            if (duration === void 0) { duration = 1000; }
            if (this._isPlaying)
                throw new Error('Can not call Tween.to() while Tween is already started or paused. Stop the Tween first.');
            this._valuesEnd = target;
            this._propertiesAreSetUp = false;
            this._duration = duration < 0 ? 0 : duration;
            return this;
        };
        Tween.prototype.duration = function (duration) {
            if (duration === void 0) { duration = 1000; }
            this._duration = duration < 0 ? 0 : duration;
            return this;
        };
        Tween.prototype.dynamic = function (dynamic) {
            if (dynamic === void 0) { dynamic = false; }
            this._isDynamic = dynamic;
            return this;
        };
        Tween.prototype.start = function (time, overrideStartingValues) {
            if (time === void 0) { time = now(); }
            if (overrideStartingValues === void 0) { overrideStartingValues = false; }
            if (this._isPlaying) {
                return this;
            }
            this._repeat = this._initialRepeat;
            if (this._reversed) {
                // If we were reversed (f.e. using the yoyo feature) then we need to
                // flip the tween direction back to forward.
                this._reversed = false;
                for (var property in this._valuesStartRepeat) {
                    this._swapEndStartRepeatValues(property);
                    this._valuesStart[property] = this._valuesStartRepeat[property];
                }
            }
            this._isPlaying = true;
            this._isPaused = false;
            this._onStartCallbackFired = false;
            this._onEveryStartCallbackFired = false;
            this._isChainStopped = false;
            this._startTime = time;
            this._startTime += this._delayTime;
            if (!this._propertiesAreSetUp || overrideStartingValues) {
                this._propertiesAreSetUp = true;
                // If dynamic is not enabled, clone the end values instead of using the passed-in end values.
                if (!this._isDynamic) {
                    var tmp = {};
                    for (var prop in this._valuesEnd)
                        tmp[prop] = this._valuesEnd[prop];
                    this._valuesEnd = tmp;
                }
                this._setupProperties(this._object, this._valuesStart, this._valuesEnd, this._valuesStartRepeat, overrideStartingValues);
            }
            return this;
        };
        Tween.prototype.startFromCurrentValues = function (time) {
            return this.start(time, true);
        };
        Tween.prototype._setupProperties = function (_object, _valuesStart, _valuesEnd, _valuesStartRepeat, overrideStartingValues) {
            for (var property in _valuesEnd) {
                var startValue = _object[property];
                var startValueIsArray = Array.isArray(startValue);
                var propType = startValueIsArray ? 'array' : typeof startValue;
                var isInterpolationList = !startValueIsArray && Array.isArray(_valuesEnd[property]);
                // If `to()` specifies a property that doesn't exist in the source object,
                // we should not set that property in the object
                if (propType === 'undefined' || propType === 'function') {
                    continue;
                }
                // Check if an Array was provided as property value
                if (isInterpolationList) {
                    var endValues = _valuesEnd[property];
                    if (endValues.length === 0) {
                        continue;
                    }
                    // Handle an array of relative values.
                    // Creates a local copy of the Array with the start value at the front
                    var temp = [startValue];
                    for (var i = 0, l = endValues.length; i < l; i += 1) {
                        var value = this._handleRelativeValue(startValue, endValues[i]);
                        if (isNaN(value)) {
                            isInterpolationList = false;
                            console.warn('Found invalid interpolation list. Skipping.');
                            break;
                        }
                        temp.push(value);
                    }
                    if (isInterpolationList) {
                        // if (_valuesStart[property] === undefined) { // handle end values only the first time. NOT NEEDED? setupProperties is now guarded by _propertiesAreSetUp.
                        _valuesEnd[property] = temp;
                        // }
                    }
                }
                // handle the deepness of the values
                if ((propType === 'object' || startValueIsArray) && startValue && !isInterpolationList) {
                    _valuesStart[property] = startValueIsArray ? [] : {};
                    var nestedObject = startValue;
                    for (var prop in nestedObject) {
                        _valuesStart[property][prop] = nestedObject[prop];
                    }
                    // TODO? repeat nested values? And yoyo? And array values?
                    _valuesStartRepeat[property] = startValueIsArray ? [] : {};
                    var endValues = _valuesEnd[property];
                    // If dynamic is not enabled, clone the end values instead of using the passed-in end values.
                    if (!this._isDynamic) {
                        var tmp = {};
                        for (var prop in endValues)
                            tmp[prop] = endValues[prop];
                        _valuesEnd[property] = endValues = tmp;
                    }
                    this._setupProperties(nestedObject, _valuesStart[property], endValues, _valuesStartRepeat[property], overrideStartingValues);
                }
                else {
                    // Save the starting value, but only once unless override is requested.
                    if (typeof _valuesStart[property] === 'undefined' || overrideStartingValues) {
                        _valuesStart[property] = startValue;
                    }
                    if (!startValueIsArray) {
                        // eslint-disable-next-line
                        // @ts-ignore FIXME?
                        _valuesStart[property] *= 1.0; // Ensures we're using numbers, not strings
                    }
                    if (isInterpolationList) {
                        // eslint-disable-next-line
                        // @ts-ignore FIXME?
                        _valuesStartRepeat[property] = _valuesEnd[property].slice().reverse();
                    }
                    else {
                        _valuesStartRepeat[property] = _valuesStart[property] || 0;
                    }
                }
            }
        };
        Tween.prototype.stop = function () {
            if (!this._isChainStopped) {
                this._isChainStopped = true;
                this.stopChainedTweens();
            }
            if (!this._isPlaying) {
                return this;
            }
            this._isPlaying = false;
            this._isPaused = false;
            if (this._onStopCallback) {
                this._onStopCallback(this._object);
            }
            return this;
        };
        Tween.prototype.end = function () {
            this._goToEnd = true;
            this.update(this._startTime + this._duration);
            return this;
        };
        Tween.prototype.pause = function (time) {
            if (time === void 0) { time = now(); }
            if (this._isPaused || !this._isPlaying) {
                return this;
            }
            this._isPaused = true;
            this._pauseStart = time;
            return this;
        };
        Tween.prototype.resume = function (time) {
            if (time === void 0) { time = now(); }
            if (!this._isPaused || !this._isPlaying) {
                return this;
            }
            this._isPaused = false;
            this._startTime += time - this._pauseStart;
            this._pauseStart = 0;
            return this;
        };
        Tween.prototype.stopChainedTweens = function () {
            for (var i = 0, numChainedTweens = this._chainedTweens.length; i < numChainedTweens; i++) {
                this._chainedTweens[i].stop();
            }
            return this;
        };
        Tween.prototype.group = function (group) {
            if (!group) {
                console.warn('tween.group() without args has been removed, use group.add(tween) instead.');
                return this;
            }
            group.add(this);
            return this;
        };
        /**
         * Removes the tween from whichever group it is in.
         */
        Tween.prototype.remove = function () {
            var _a;
            (_a = this._group) === null || _a === void 0 ? void 0 : _a.remove(this);
            return this;
        };
        Tween.prototype.delay = function (amount) {
            if (amount === void 0) { amount = 0; }
            this._delayTime = amount;
            return this;
        };
        Tween.prototype.repeat = function (times) {
            if (times === void 0) { times = 0; }
            this._initialRepeat = times;
            this._repeat = times;
            return this;
        };
        Tween.prototype.repeatDelay = function (amount) {
            this._repeatDelayTime = amount;
            return this;
        };
        Tween.prototype.yoyo = function (yoyo) {
            if (yoyo === void 0) { yoyo = false; }
            this._yoyo = yoyo;
            return this;
        };
        Tween.prototype.easing = function (easingFunction) {
            if (easingFunction === void 0) { easingFunction = Easing.Linear.None; }
            this._easingFunction = easingFunction;
            return this;
        };
        Tween.prototype.interpolation = function (interpolationFunction) {
            if (interpolationFunction === void 0) { interpolationFunction = Interpolation.Linear; }
            this._interpolationFunction = interpolationFunction;
            return this;
        };
        // eslint-disable-next-line
        Tween.prototype.chain = function () {
            var tweens = [];
            for (var _i = 0; _i < arguments.length; _i++) {
                tweens[_i] = arguments[_i];
            }
            this._chainedTweens = tweens;
            return this;
        };
        Tween.prototype.onStart = function (callback) {
            this._onStartCallback = callback;
            return this;
        };
        Tween.prototype.onEveryStart = function (callback) {
            this._onEveryStartCallback = callback;
            return this;
        };
        Tween.prototype.onUpdate = function (callback) {
            this._onUpdateCallback = callback;
            return this;
        };
        Tween.prototype.onRepeat = function (callback) {
            this._onRepeatCallback = callback;
            return this;
        };
        Tween.prototype.onComplete = function (callback) {
            this._onCompleteCallback = callback;
            return this;
        };
        Tween.prototype.onStop = function (callback) {
            this._onStopCallback = callback;
            return this;
        };
        /**
         * @returns true if the tween is still playing after the update, false
         * otherwise (calling update on a paused tween still returns true because
         * it is still playing, just paused).
         *
         * @param autoStart - When true, calling update will implicitly call start()
         * as well. Note, if you stop() or end() the tween, but are still calling
         * update(), it will start again!
         */
        Tween.prototype.update = function (time, autoStart) {
            var _this = this;
            var _a;
            if (time === void 0) { time = now(); }
            if (autoStart === void 0) { autoStart = Tween.autoStartOnUpdate; }
            if (this._isPaused)
                return true;
            var property;
            if (!this._goToEnd && !this._isPlaying) {
                if (autoStart)
                    this.start(time, true);
                else
                    return false;
            }
            this._goToEnd = false;
            if (time < this._startTime) {
                return true;
            }
            if (this._onStartCallbackFired === false) {
                if (this._onStartCallback) {
                    this._onStartCallback(this._object);
                }
                this._onStartCallbackFired = true;
            }
            if (this._onEveryStartCallbackFired === false) {
                if (this._onEveryStartCallback) {
                    this._onEveryStartCallback(this._object);
                }
                this._onEveryStartCallbackFired = true;
            }
            var elapsedTime = time - this._startTime;
            var durationAndDelay = this._duration + ((_a = this._repeatDelayTime) !== null && _a !== void 0 ? _a : this._delayTime);
            var totalTime = this._duration + this._repeat * durationAndDelay;
            var calculateElapsedPortion = function () {
                if (_this._duration === 0)
                    return 1;
                if (elapsedTime > totalTime) {
                    return 1;
                }
                var timesRepeated = Math.trunc(elapsedTime / durationAndDelay);
                var timeIntoCurrentRepeat = elapsedTime - timesRepeated * durationAndDelay;
                // TODO use %?
                // const timeIntoCurrentRepeat = elapsedTime % durationAndDelay
                var portion = Math.min(timeIntoCurrentRepeat / _this._duration, 1);
                if (portion === 0 && elapsedTime === _this._duration) {
                    return 1;
                }
                return portion;
            };
            var elapsed = calculateElapsedPortion();
            var value = this._easingFunction(elapsed);
            // properties transformations
            this._updateProperties(this._object, this._valuesStart, this._valuesEnd, value);
            if (this._onUpdateCallback) {
                this._onUpdateCallback(this._object, elapsed);
            }
            if (this._duration === 0 || elapsedTime >= this._duration) {
                if (this._repeat > 0) {
                    var completeCount = Math.min(Math.trunc((elapsedTime - this._duration) / durationAndDelay) + 1, this._repeat);
                    if (isFinite(this._repeat)) {
                        this._repeat -= completeCount;
                    }
                    // Reassign starting values, restart by making startTime = now
                    for (property in this._valuesStartRepeat) {
                        if (!this._yoyo && typeof this._valuesEnd[property] === 'string') {
                            this._valuesStartRepeat[property] =
                                // eslint-disable-next-line
                                // @ts-ignore FIXME?
                                this._valuesStartRepeat[property] + parseFloat(this._valuesEnd[property]);
                        }
                        if (this._yoyo) {
                            this._swapEndStartRepeatValues(property);
                        }
                        this._valuesStart[property] = this._valuesStartRepeat[property];
                    }
                    if (this._yoyo) {
                        this._reversed = !this._reversed;
                    }
                    this._startTime += durationAndDelay * completeCount;
                    if (this._onRepeatCallback) {
                        this._onRepeatCallback(this._object);
                    }
                    this._onEveryStartCallbackFired = false;
                    return true;
                }
                else {
                    if (this._onCompleteCallback) {
                        this._onCompleteCallback(this._object);
                    }
                    for (var i = 0, numChainedTweens = this._chainedTweens.length; i < numChainedTweens; i++) {
                        // Make the chained tweens start exactly at the time they should,
                        // even if the `update()` method was called way past the duration of the tween
                        this._chainedTweens[i].start(this._startTime + this._duration, false);
                    }
                    this._isPlaying = false;
                    return false;
                }
            }
            return true;
        };
        Tween.prototype._updateProperties = function (_object, _valuesStart, _valuesEnd, value) {
            for (var property in _valuesEnd) {
                // Don't update properties that do not exist in the source object
                if (_valuesStart[property] === undefined) {
                    continue;
                }
                var start = _valuesStart[property] || 0;
                var end = _valuesEnd[property];
                var startIsArray = Array.isArray(_object[property]);
                var endIsArray = Array.isArray(end);
                var isInterpolationList = !startIsArray && endIsArray;
                if (isInterpolationList) {
                    _object[property] = this._interpolationFunction(end, value);
                }
                else if (typeof end === 'object' && end) {
                    // eslint-disable-next-line
                    // @ts-ignore FIXME?
                    this._updateProperties(_object[property], start, end, value);
                }
                else {
                    // Parses relative end values with start as base (e.g.: +10, -3)
                    end = this._handleRelativeValue(start, end);
                    // Protect against non numeric properties.
                    if (typeof end === 'number') {
                        // eslint-disable-next-line
                        // @ts-ignore FIXME?
                        _object[property] = start + (end - start) * value;
                    }
                }
            }
        };
        Tween.prototype._handleRelativeValue = function (start, end) {
            if (typeof end !== 'string') {
                return end;
            }
            if (end.charAt(0) === '+' || end.charAt(0) === '-') {
                return start + parseFloat(end);
            }
            return parseFloat(end);
        };
        Tween.prototype._swapEndStartRepeatValues = function (property) {
            var tmp = this._valuesStartRepeat[property];
            var endValue = this._valuesEnd[property];
            if (typeof endValue === 'string') {
                this._valuesStartRepeat[property] = this._valuesStartRepeat[property] + parseFloat(endValue);
            }
            else {
                this._valuesStartRepeat[property] = this._valuesEnd[property];
            }
            this._valuesEnd[property] = tmp;
        };
        Tween.autoStartOnUpdate = false;
        return Tween;
    }());

    var VERSION = '25.0.0';

    /**
     * Tween.js - Licensed under the MIT license
     * https://github.com/tweenjs/tween.js
     * ----------------------------------------------
     *
     * See https://github.com/tweenjs/tween.js/graphs/contributors for the full list of contributors.
     * Thank you all, you're awesome!
     */
    var nextId = Sequence.nextId;
    /**
     * Controlling groups of tweens
     *
     * Using the TWEEN singleton to manage your tweens can cause issues in large apps with many components.
     * In these cases, you may want to create your own smaller groups of tweens.
     */
    var TWEEN = mainGroup;
    // This is the best way to export things in a way that's compatible with both ES
    // Modules and CommonJS, without build hacks, and so as not to break the
    // existing API.
    // https://github.com/rollup/rollup/issues/1961#issuecomment-423037881
    /**
     * @deprecated The global TWEEN Group will be removed in a following major
     * release. To migrate, create a `new Group()` instead of using `TWEEN` as a
     * group.
     *
     * Old code:
     *
     * ```js
     * import * as TWEEN from '@tweenjs/tween.js'
     *
     * //...
     *
     * const tween = new TWEEN.Tween(obj)
     * const tween2 = new TWEEN.Tween(obj2)
     *
     * //...
     *
     * requestAnimationFrame(function loop(time) {
     *   TWEEN.update(time)
     *   requestAnimationFrame(loop)
     * })
     * ```
     *
     * New code:
     *
     * ```js
     * import {Tween, Group} from '@tweenjs/tween.js'
     *
     * //...
     *
     * const tween = new Tween(obj)
     * const tween2 = new TWEEN.Tween(obj2)
     *
     * //...
     *
     * const group = new Group()
     * group.add(tween)
     * group.add(tween2)
     *
     * //...
     *
     * requestAnimationFrame(function loop(time) {
     *   group.update(time)
     *   requestAnimationFrame(loop)
     * })
     * ```
     */
    var getAll = TWEEN.getAll.bind(TWEEN);
    /**
     * @deprecated The global TWEEN Group will be removed in a following major
     * release. To migrate, create a `new Group()` instead of using `TWEEN` as a
     * group.
     *
     * Old code:
     *
     * ```js
     * import * as TWEEN from '@tweenjs/tween.js'
     *
     * //...
     *
     * const tween = new TWEEN.Tween(obj)
     * const tween2 = new TWEEN.Tween(obj2)
     *
     * //...
     *
     * requestAnimationFrame(function loop(time) {
     *   TWEEN.update(time)
     *   requestAnimationFrame(loop)
     * })
     * ```
     *
     * New code:
     *
     * ```js
     * import {Tween, Group} from '@tweenjs/tween.js'
     *
     * //...
     *
     * const tween = new Tween(obj)
     * const tween2 = new TWEEN.Tween(obj2)
     *
     * //...
     *
     * const group = new Group()
     * group.add(tween)
     * group.add(tween2)
     *
     * //...
     *
     * requestAnimationFrame(function loop(time) {
     *   group.update(time)
     *   requestAnimationFrame(loop)
     * })
     * ```
     */
    var removeAll = TWEEN.removeAll.bind(TWEEN);
    /**
     * @deprecated The global TWEEN Group will be removed in a following major
     * release. To migrate, create a `new Group()` instead of using `TWEEN` as a
     * group.
     *
     * Old code:
     *
     * ```js
     * import * as TWEEN from '@tweenjs/tween.js'
     *
     * //...
     *
     * const tween = new TWEEN.Tween(obj)
     * const tween2 = new TWEEN.Tween(obj2)
     *
     * //...
     *
     * requestAnimationFrame(function loop(time) {
     *   TWEEN.update(time)
     *   requestAnimationFrame(loop)
     * })
     * ```
     *
     * New code:
     *
     * ```js
     * import {Tween, Group} from '@tweenjs/tween.js'
     *
     * //...
     *
     * const tween = new Tween(obj)
     * const tween2 = new TWEEN.Tween(obj2)
     *
     * //...
     *
     * const group = new Group()
     * group.add(tween)
     * group.add(tween2)
     *
     * //...
     *
     * requestAnimationFrame(function loop(time) {
     *   group.update(time)
     *   requestAnimationFrame(loop)
     * })
     * ```
     */
    var add = TWEEN.add.bind(TWEEN);
    /**
     * @deprecated The global TWEEN Group will be removed in a following major
     * release. To migrate, create a `new Group()` instead of using `TWEEN` as a
     * group.
     *
     * Old code:
     *
     * ```js
     * import * as TWEEN from '@tweenjs/tween.js'
     *
     * //...
     *
     * const tween = new TWEEN.Tween(obj)
     * const tween2 = new TWEEN.Tween(obj2)
     *
     * //...
     *
     * requestAnimationFrame(function loop(time) {
     *   TWEEN.update(time)
     *   requestAnimationFrame(loop)
     * })
     * ```
     *
     * New code:
     *
     * ```js
     * import {Tween, Group} from '@tweenjs/tween.js'
     *
     * //...
     *
     * const tween = new Tween(obj)
     * const tween2 = new TWEEN.Tween(obj2)
     *
     * //...
     *
     * const group = new Group()
     * group.add(tween)
     * group.add(tween2)
     *
     * //...
     *
     * requestAnimationFrame(function loop(time) {
     *   group.update(time)
     *   requestAnimationFrame(loop)
     * })
     * ```
     */
    var remove = TWEEN.remove.bind(TWEEN);
    /**
     * @deprecated The global TWEEN Group will be removed in a following major
     * release. To migrate, create a `new Group()` instead of using `TWEEN` as a
     * group.
     *
     * Old code:
     *
     * ```js
     * import * as TWEEN from '@tweenjs/tween.js'
     *
     * //...
     *
     * const tween = new TWEEN.Tween(obj)
     * const tween2 = new TWEEN.Tween(obj2)
     *
     * //...
     *
     * requestAnimationFrame(function loop(time) {
     *   TWEEN.update(time)
     *   requestAnimationFrame(loop)
     * })
     * ```
     *
     * New code:
     *
     * ```js
     * import {Tween, Group} from '@tweenjs/tween.js'
     *
     * //...
     *
     * const tween = new Tween(obj)
     * const tween2 = new TWEEN.Tween(obj2)
     *
     * //...
     *
     * const group = new Group()
     * group.add(tween)
     * group.add(tween2)
     *
     * //...
     *
     * requestAnimationFrame(function loop(time) {
     *   group.update(time)
     *   requestAnimationFrame(loop)
     * })
     * ```
     */
    var update = TWEEN.update.bind(TWEEN);
    var exports$1 = {
        Easing: Easing,
        Group: Group,
        Interpolation: Interpolation,
        now: now,
        Sequence: Sequence,
        nextId: nextId,
        Tween: Tween,
        VERSION: VERSION,
        /**
         * @deprecated The global TWEEN Group will be removed in a following major
         * release. To migrate, create a `new Group()` instead of using `TWEEN` as a
         * group.
         *
         * Old code:
         *
         * ```js
         * import * as TWEEN from '@tweenjs/tween.js'
         *
         * //...
         *
         * const tween = new TWEEN.Tween(obj)
         * const tween2 = new TWEEN.Tween(obj2)
         *
         * //...
         *
         * requestAnimationFrame(function loop(time) {
         *   TWEEN.update(time)
         *   requestAnimationFrame(loop)
         * })
         * ```
         *
         * New code:
         *
         * ```js
         * import {Tween, Group} from '@tweenjs/tween.js'
         *
         * //...
         *
         * const tween = new Tween(obj)
         * const tween2 = new TWEEN.Tween(obj2)
         *
         * //...
         *
         * const group = new Group()
         * group.add(tween)
         * group.add(tween2)
         *
         * //...
         *
         * requestAnimationFrame(function loop(time) {
         *   group.update(time)
         *   requestAnimationFrame(loop)
         * })
         * ```
         */
        getAll: getAll,
        /**
         * @deprecated The global TWEEN Group will be removed in a following major
         * release. To migrate, create a `new Group()` instead of using `TWEEN` as a
         * group.
         *
         * Old code:
         *
         * ```js
         * import * as TWEEN from '@tweenjs/tween.js'
         *
         * //...
         *
         * const tween = new TWEEN.Tween(obj)
         * const tween2 = new TWEEN.Tween(obj2)
         *
         * //...
         *
         * requestAnimationFrame(function loop(time) {
         *   TWEEN.update(time)
         *   requestAnimationFrame(loop)
         * })
         * ```
         *
         * New code:
         *
         * ```js
         * import {Tween, Group} from '@tweenjs/tween.js'
         *
         * //...
         *
         * const tween = new Tween(obj)
         * const tween2 = new TWEEN.Tween(obj2)
         *
         * //...
         *
         * const group = new Group()
         * group.add(tween)
         * group.add(tween2)
         *
         * //...
         *
         * requestAnimationFrame(function loop(time) {
         *   group.update(time)
         *   requestAnimationFrame(loop)
         * })
         * ```
         */
        removeAll: removeAll,
        /**
         * @deprecated The global TWEEN Group will be removed in a following major
         * release. To migrate, create a `new Group()` instead of using `TWEEN` as a
         * group.
         *
         * Old code:
         *
         * ```js
         * import * as TWEEN from '@tweenjs/tween.js'
         *
         * //...
         *
         * const tween = new TWEEN.Tween(obj)
         * const tween2 = new TWEEN.Tween(obj2)
         *
         * //...
         *
         * requestAnimationFrame(function loop(time) {
         *   TWEEN.update(time)
         *   requestAnimationFrame(loop)
         * })
         * ```
         *
         * New code:
         *
         * ```js
         * import {Tween, Group} from '@tweenjs/tween.js'
         *
         * //...
         *
         * const tween = new Tween(obj)
         * const tween2 = new TWEEN.Tween(obj2)
         *
         * //...
         *
         * const group = new Group()
         * group.add(tween)
         * group.add(tween2)
         *
         * //...
         *
         * requestAnimationFrame(function loop(time) {
         *   group.update(time)
         *   requestAnimationFrame(loop)
         * })
         * ```
         */
        add: add,
        /**
         * @deprecated The global TWEEN Group will be removed in a following major
         * release. To migrate, create a `new Group()` instead of using `TWEEN` as a
         * group.
         *
         * Old code:
         *
         * ```js
         * import * as TWEEN from '@tweenjs/tween.js'
         *
         * //...
         *
         * const tween = new TWEEN.Tween(obj)
         * const tween2 = new TWEEN.Tween(obj2)
         *
         * //...
         *
         * requestAnimationFrame(function loop(time) {
         *   TWEEN.update(time)
         *   requestAnimationFrame(loop)
         * })
         * ```
         *
         * New code:
         *
         * ```js
         * import {Tween, Group} from '@tweenjs/tween.js'
         *
         * //...
         *
         * const tween = new Tween(obj)
         * const tween2 = new TWEEN.Tween(obj2)
         *
         * //...
         *
         * const group = new Group()
         * group.add(tween)
         * group.add(tween2)
         *
         * //...
         *
         * requestAnimationFrame(function loop(time) {
         *   group.update(time)
         *   requestAnimationFrame(loop)
         * })
         * ```
         */
        remove: remove,
        /**
         * @deprecated The global TWEEN Group will be removed in a following major
         * release. To migrate, create a `new Group()` instead of using `TWEEN` as a
         * group.
         *
         * Old code:
         *
         * ```js
         * import * as TWEEN from '@tweenjs/tween.js'
         *
         * //...
         *
         * const tween = new TWEEN.Tween(obj)
         * const tween2 = new TWEEN.Tween(obj2)
         *
         * //...
         *
         * requestAnimationFrame(function loop(time) {
         *   TWEEN.update(time)
         *   requestAnimationFrame(loop)
         * })
         * ```
         *
         * New code:
         *
         * ```js
         * import {Tween, Group} from '@tweenjs/tween.js'
         *
         * //...
         *
         * const tween = new Tween(obj)
         * const tween2 = new TWEEN.Tween(obj2)
         *
         * //...
         *
         * const group = new Group()
         * group.add(tween)
         * group.add(tween2)
         *
         * //...
         *
         * requestAnimationFrame(function loop(time) {
         *   group.update(time)
         *   requestAnimationFrame(loop)
         * })
         * ```
         */
        update: update,
    };

    exports.Easing = Easing;
    exports.Group = Group;
    exports.Interpolation = Interpolation;
    exports.Sequence = Sequence;
    exports.Tween = Tween;
    exports.VERSION = VERSION;
    exports.add = add;
    exports.default = exports$1;
    exports.getAll = getAll;
    exports.nextId = nextId;
    exports.now = now;
    exports.remove = remove;
    exports.removeAll = removeAll;
    exports.update = update;

    Object.defineProperty(exports, '__esModule', { value: true });

}));

;window.fieldNoise=(()=>{/*
 * A fast javascript implementation of simplex noise by Jonas Wagner

Based on a speed-improved simplex noise algorithm for 2D, 3D and 4D in Java.
Which is based on example code by Stefan Gustavson (stegu@itn.liu.se).
With Optimisations by Peter Eastman (peastman@drizzle.stanford.edu).
Better rank ordering method by Stefan Gustavson in 2012.

 Copyright (c) 2024 Jonas Wagner

 Permission is hereby granted, free of charge, to any person obtaining a copy
 of this software and associated documentation files (the "Software"), to deal
 in the Software without restriction, including without limitation the rights
 to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
 copies of the Software, and to permit persons to whom the Software is
 furnished to do so, subject to the following conditions:

 The above copyright notice and this permission notice shall be included in all
 copies or substantial portions of the Software.

 THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
 IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
 FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
 AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
 LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
 OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
 SOFTWARE.
 */
// these __PURE__ comments help uglifyjs with dead code removal
//
const SQRT3 = /*#__PURE__*/ Math.sqrt(3.0);
const SQRT5 = /*#__PURE__*/ Math.sqrt(5.0);
const F2 = 0.5 * (SQRT3 - 1.0);
const G2 = (3.0 - SQRT3) / 6.0;
const F3 = 1.0 / 3.0;
const G3 = 1.0 / 6.0;
const F4 = (SQRT5 - 1.0) / 4.0;
const G4 = (5.0 - SQRT5) / 20.0;
// I'm really not sure why this | 0 (basically a coercion to int)
// is making this faster but I get ~5 million ops/sec more on the
// benchmarks across the board or a ~10% speedup.
const fastFloor = (x) => Math.floor(x) | 0;
const grad2 = /*#__PURE__*/ new Float64Array([1, 1,
    -1, 1,
    1, -1,
    -1, -1,
    1, 0,
    -1, 0,
    1, 0,
    -1, 0,
    0, 1,
    0, -1,
    0, 1,
    0, -1]);
// double seems to be faster than single or int's
// probably because most operations are in double precision
const grad3 = /*#__PURE__*/ new Float64Array([1, 1, 0,
    -1, 1, 0,
    1, -1, 0,
    -1, -1, 0,
    1, 0, 1,
    -1, 0, 1,
    1, 0, -1,
    -1, 0, -1,
    0, 1, 1,
    0, -1, 1,
    0, 1, -1,
    0, -1, -1]);
// double is a bit quicker here as well
const grad4 = /*#__PURE__*/ new Float64Array([0, 1, 1, 1, 0, 1, 1, -1, 0, 1, -1, 1, 0, 1, -1, -1,
    0, -1, 1, 1, 0, -1, 1, -1, 0, -1, -1, 1, 0, -1, -1, -1,
    1, 0, 1, 1, 1, 0, 1, -1, 1, 0, -1, 1, 1, 0, -1, -1,
    -1, 0, 1, 1, -1, 0, 1, -1, -1, 0, -1, 1, -1, 0, -1, -1,
    1, 1, 0, 1, 1, 1, 0, -1, 1, -1, 0, 1, 1, -1, 0, -1,
    -1, 1, 0, 1, -1, 1, 0, -1, -1, -1, 0, 1, -1, -1, 0, -1,
    1, 1, 1, 0, 1, 1, -1, 0, 1, -1, 1, 0, 1, -1, -1, 0,
    -1, 1, 1, 0, -1, 1, -1, 0, -1, -1, 1, 0, -1, -1, -1, 0]);
/**
 * Creates a 2D noise function
 * @param random the random function that will be used to build the permutation table
 * @returns {NoiseFunction2D}
 */
function createNoise2D(random = Math.random) {
    const perm = buildPermutationTable(random);
    // precalculating this yields a little ~3% performance improvement.
    const permGrad2x = new Float64Array(perm).map(v => grad2[(v % 12) * 2]);
    const permGrad2y = new Float64Array(perm).map(v => grad2[(v % 12) * 2 + 1]);
    return function noise2D(x, y) {
        // if(!isFinite(x) || !isFinite(y)) return 0;
        let n0 = 0; // Noise contributions from the three corners
        let n1 = 0;
        let n2 = 0;
        // Skew the input space to determine which simplex cell we're in
        const s = (x + y) * F2; // Hairy factor for 2D
        const i = fastFloor(x + s);
        const j = fastFloor(y + s);
        const t = (i + j) * G2;
        const X0 = i - t; // Unskew the cell origin back to (x,y) space
        const Y0 = j - t;
        const x0 = x - X0; // The x,y distances from the cell origin
        const y0 = y - Y0;
        // For the 2D case, the simplex shape is an equilateral triangle.
        // Determine which simplex we are in.
        let i1, j1; // Offsets for second (middle) corner of simplex in (i,j) coords
        if (x0 > y0) {
            i1 = 1;
            j1 = 0;
        } // lower triangle, XY order: (0,0)->(1,0)->(1,1)
        else {
            i1 = 0;
            j1 = 1;
        } // upper triangle, YX order: (0,0)->(0,1)->(1,1)
        // A step of (1,0) in (i,j) means a step of (1-c,-c) in (x,y), and
        // a step of (0,1) in (i,j) means a step of (-c,1-c) in (x,y), where
        // c = (3-sqrt(3))/6
        const x1 = x0 - i1 + G2; // Offsets for middle corner in (x,y) unskewed coords
        const y1 = y0 - j1 + G2;
        const x2 = x0 - 1.0 + 2.0 * G2; // Offsets for last corner in (x,y) unskewed coords
        const y2 = y0 - 1.0 + 2.0 * G2;
        // Work out the hashed gradient indices of the three simplex corners
        const ii = i & 255;
        const jj = j & 255;
        // Calculate the contribution from the three corners
        let t0 = 0.5 - x0 * x0 - y0 * y0;
        if (t0 >= 0) {
            const gi0 = ii + perm[jj];
            const g0x = permGrad2x[gi0];
            const g0y = permGrad2y[gi0];
            t0 *= t0;
            // n0 = t0 * t0 * (grad2[gi0] * x0 + grad2[gi0 + 1] * y0); // (x,y) of grad3 used for 2D gradient
            n0 = t0 * t0 * (g0x * x0 + g0y * y0);
        }
        let t1 = 0.5 - x1 * x1 - y1 * y1;
        if (t1 >= 0) {
            const gi1 = ii + i1 + perm[jj + j1];
            const g1x = permGrad2x[gi1];
            const g1y = permGrad2y[gi1];
            t1 *= t1;
            // n1 = t1 * t1 * (grad2[gi1] * x1 + grad2[gi1 + 1] * y1);
            n1 = t1 * t1 * (g1x * x1 + g1y * y1);
        }
        let t2 = 0.5 - x2 * x2 - y2 * y2;
        if (t2 >= 0) {
            const gi2 = ii + 1 + perm[jj + 1];
            const g2x = permGrad2x[gi2];
            const g2y = permGrad2y[gi2];
            t2 *= t2;
            // n2 = t2 * t2 * (grad2[gi2] * x2 + grad2[gi2 + 1] * y2);
            n2 = t2 * t2 * (g2x * x2 + g2y * y2);
        }
        // Add contributions from each corner to get the final noise value.
        // The result is scaled to return values in the interval [-1,1].
        return 70.0 * (n0 + n1 + n2);
    };
}
/**
 * Creates a 3D noise function
 * @param random the random function that will be used to build the permutation table
 * @returns {NoiseFunction3D}
 */
function createNoise3D(random = Math.random) {
    const perm = buildPermutationTable(random);
    // precalculating these seems to yield a speedup of over 15%
    const permGrad3x = new Float64Array(perm).map(v => grad3[(v % 12) * 3]);
    const permGrad3y = new Float64Array(perm).map(v => grad3[(v % 12) * 3 + 1]);
    const permGrad3z = new Float64Array(perm).map(v => grad3[(v % 12) * 3 + 2]);
    return function noise3D(x, y, z) {
        let n0, n1, n2, n3; // Noise contributions from the four corners
        // Skew the input space to determine which simplex cell we're in
        const s = (x + y + z) * F3; // Very nice and simple skew factor for 3D
        const i = fastFloor(x + s);
        const j = fastFloor(y + s);
        const k = fastFloor(z + s);
        const t = (i + j + k) * G3;
        const X0 = i - t; // Unskew the cell origin back to (x,y,z) space
        const Y0 = j - t;
        const Z0 = k - t;
        const x0 = x - X0; // The x,y,z distances from the cell origin
        const y0 = y - Y0;
        const z0 = z - Z0;
        // For the 3D case, the simplex shape is a slightly irregular tetrahedron.
        // Determine which simplex we are in.
        let i1, j1, k1; // Offsets for second corner of simplex in (i,j,k) coords
        let i2, j2, k2; // Offsets for third corner of simplex in (i,j,k) coords
        if (x0 >= y0) {
            if (y0 >= z0) {
                i1 = 1;
                j1 = 0;
                k1 = 0;
                i2 = 1;
                j2 = 1;
                k2 = 0;
            } // X Y Z order
            else if (x0 >= z0) {
                i1 = 1;
                j1 = 0;
                k1 = 0;
                i2 = 1;
                j2 = 0;
                k2 = 1;
            } // X Z Y order
            else {
                i1 = 0;
                j1 = 0;
                k1 = 1;
                i2 = 1;
                j2 = 0;
                k2 = 1;
            } // Z X Y order
        }
        else { // x0<y0
            if (y0 < z0) {
                i1 = 0;
                j1 = 0;
                k1 = 1;
                i2 = 0;
                j2 = 1;
                k2 = 1;
            } // Z Y X order
            else if (x0 < z0) {
                i1 = 0;
                j1 = 1;
                k1 = 0;
                i2 = 0;
                j2 = 1;
                k2 = 1;
            } // Y Z X order
            else {
                i1 = 0;
                j1 = 1;
                k1 = 0;
                i2 = 1;
                j2 = 1;
                k2 = 0;
            } // Y X Z order
        }
        // A step of (1,0,0) in (i,j,k) means a step of (1-c,-c,-c) in (x,y,z),
        // a step of (0,1,0) in (i,j,k) means a step of (-c,1-c,-c) in (x,y,z), and
        // a step of (0,0,1) in (i,j,k) means a step of (-c,-c,1-c) in (x,y,z), where
        // c = 1/6.
        const x1 = x0 - i1 + G3; // Offsets for second corner in (x,y,z) coords
        const y1 = y0 - j1 + G3;
        const z1 = z0 - k1 + G3;
        const x2 = x0 - i2 + 2.0 * G3; // Offsets for third corner in (x,y,z) coords
        const y2 = y0 - j2 + 2.0 * G3;
        const z2 = z0 - k2 + 2.0 * G3;
        const x3 = x0 - 1.0 + 3.0 * G3; // Offsets for last corner in (x,y,z) coords
        const y3 = y0 - 1.0 + 3.0 * G3;
        const z3 = z0 - 1.0 + 3.0 * G3;
        // Work out the hashed gradient indices of the four simplex corners
        const ii = i & 255;
        const jj = j & 255;
        const kk = k & 255;
        // Calculate the contribution from the four corners
        let t0 = 0.6 - x0 * x0 - y0 * y0 - z0 * z0;
        if (t0 < 0)
            n0 = 0.0;
        else {
            const gi0 = ii + perm[jj + perm[kk]];
            t0 *= t0;
            n0 = t0 * t0 * (permGrad3x[gi0] * x0 + permGrad3y[gi0] * y0 + permGrad3z[gi0] * z0);
        }
        let t1 = 0.6 - x1 * x1 - y1 * y1 - z1 * z1;
        if (t1 < 0)
            n1 = 0.0;
        else {
            const gi1 = ii + i1 + perm[jj + j1 + perm[kk + k1]];
            t1 *= t1;
            n1 = t1 * t1 * (permGrad3x[gi1] * x1 + permGrad3y[gi1] * y1 + permGrad3z[gi1] * z1);
        }
        let t2 = 0.6 - x2 * x2 - y2 * y2 - z2 * z2;
        if (t2 < 0)
            n2 = 0.0;
        else {
            const gi2 = ii + i2 + perm[jj + j2 + perm[kk + k2]];
            t2 *= t2;
            n2 = t2 * t2 * (permGrad3x[gi2] * x2 + permGrad3y[gi2] * y2 + permGrad3z[gi2] * z2);
        }
        let t3 = 0.6 - x3 * x3 - y3 * y3 - z3 * z3;
        if (t3 < 0)
            n3 = 0.0;
        else {
            const gi3 = ii + 1 + perm[jj + 1 + perm[kk + 1]];
            t3 *= t3;
            n3 = t3 * t3 * (permGrad3x[gi3] * x3 + permGrad3y[gi3] * y3 + permGrad3z[gi3] * z3);
        }
        // Add contributions from each corner to get the final noise value.
        // The result is scaled to stay just inside [-1,1]
        return 32.0 * (n0 + n1 + n2 + n3);
    };
}
/**
 * Creates a 4D noise function
 * @param random the random function that will be used to build the permutation table
 * @returns {NoiseFunction4D}
 */
function createNoise4D(random = Math.random) {
    const perm = buildPermutationTable(random);
    // precalculating these leads to a ~10% speedup
    const permGrad4x = new Float64Array(perm).map(v => grad4[(v % 32) * 4]);
    const permGrad4y = new Float64Array(perm).map(v => grad4[(v % 32) * 4 + 1]);
    const permGrad4z = new Float64Array(perm).map(v => grad4[(v % 32) * 4 + 2]);
    const permGrad4w = new Float64Array(perm).map(v => grad4[(v % 32) * 4 + 3]);
    return function noise4D(x, y, z, w) {
        let n0, n1, n2, n3, n4; // Noise contributions from the five corners
        // Skew the (x,y,z,w) space to determine which cell of 24 simplices we're in
        const s = (x + y + z + w) * F4; // Factor for 4D skewing
        const i = fastFloor(x + s);
        const j = fastFloor(y + s);
        const k = fastFloor(z + s);
        const l = fastFloor(w + s);
        const t = (i + j + k + l) * G4; // Factor for 4D unskewing
        const X0 = i - t; // Unskew the cell origin back to (x,y,z,w) space
        const Y0 = j - t;
        const Z0 = k - t;
        const W0 = l - t;
        const x0 = x - X0; // The x,y,z,w distances from the cell origin
        const y0 = y - Y0;
        const z0 = z - Z0;
        const w0 = w - W0;
        // For the 4D case, the simplex is a 4D shape I won't even try to describe.
        // To find out which of the 24 possible simplices we're in, we need to
        // determine the magnitude ordering of x0, y0, z0 and w0.
        // Six pair-wise comparisons are performed between each possible pair
        // of the four coordinates, and the results are used to rank the numbers.
        let rankx = 0;
        let ranky = 0;
        let rankz = 0;
        let rankw = 0;
        if (x0 > y0)
            rankx++;
        else
            ranky++;
        if (x0 > z0)
            rankx++;
        else
            rankz++;
        if (x0 > w0)
            rankx++;
        else
            rankw++;
        if (y0 > z0)
            ranky++;
        else
            rankz++;
        if (y0 > w0)
            ranky++;
        else
            rankw++;
        if (z0 > w0)
            rankz++;
        else
            rankw++;
        // simplex[c] is a 4-vector with the numbers 0, 1, 2 and 3 in some order.
        // Many values of c will never occur, since e.g. x>y>z>w makes x<z, y<w and x<w
        // impossible. Only the 24 indices which have non-zero entries make any sense.
        // We use a thresholding to set the coordinates in turn from the largest magnitude.
        // Rank 3 denotes the largest coordinate.
        // Rank 2 denotes the second largest coordinate.
        // Rank 1 denotes the second smallest coordinate.
        // The integer offsets for the second simplex corner
        const i1 = rankx >= 3 ? 1 : 0;
        const j1 = ranky >= 3 ? 1 : 0;
        const k1 = rankz >= 3 ? 1 : 0;
        const l1 = rankw >= 3 ? 1 : 0;
        // The integer offsets for the third simplex corner
        const i2 = rankx >= 2 ? 1 : 0;
        const j2 = ranky >= 2 ? 1 : 0;
        const k2 = rankz >= 2 ? 1 : 0;
        const l2 = rankw >= 2 ? 1 : 0;
        // The integer offsets for the fourth simplex corner
        const i3 = rankx >= 1 ? 1 : 0;
        const j3 = ranky >= 1 ? 1 : 0;
        const k3 = rankz >= 1 ? 1 : 0;
        const l3 = rankw >= 1 ? 1 : 0;
        // The fifth corner has all coordinate offsets = 1, so no need to compute that.
        const x1 = x0 - i1 + G4; // Offsets for second corner in (x,y,z,w) coords
        const y1 = y0 - j1 + G4;
        const z1 = z0 - k1 + G4;
        const w1 = w0 - l1 + G4;
        const x2 = x0 - i2 + 2.0 * G4; // Offsets for third corner in (x,y,z,w) coords
        const y2 = y0 - j2 + 2.0 * G4;
        const z2 = z0 - k2 + 2.0 * G4;
        const w2 = w0 - l2 + 2.0 * G4;
        const x3 = x0 - i3 + 3.0 * G4; // Offsets for fourth corner in (x,y,z,w) coords
        const y3 = y0 - j3 + 3.0 * G4;
        const z3 = z0 - k3 + 3.0 * G4;
        const w3 = w0 - l3 + 3.0 * G4;
        const x4 = x0 - 1.0 + 4.0 * G4; // Offsets for last corner in (x,y,z,w) coords
        const y4 = y0 - 1.0 + 4.0 * G4;
        const z4 = z0 - 1.0 + 4.0 * G4;
        const w4 = w0 - 1.0 + 4.0 * G4;
        // Work out the hashed gradient indices of the five simplex corners
        const ii = i & 255;
        const jj = j & 255;
        const kk = k & 255;
        const ll = l & 255;
        // Calculate the contribution from the five corners
        let t0 = 0.6 - x0 * x0 - y0 * y0 - z0 * z0 - w0 * w0;
        if (t0 < 0)
            n0 = 0.0;
        else {
            const gi0 = ii + perm[jj + perm[kk + perm[ll]]];
            t0 *= t0;
            n0 = t0 * t0 * (permGrad4x[gi0] * x0 + permGrad4y[gi0] * y0 + permGrad4z[gi0] * z0 + permGrad4w[gi0] * w0);
        }
        let t1 = 0.6 - x1 * x1 - y1 * y1 - z1 * z1 - w1 * w1;
        if (t1 < 0)
            n1 = 0.0;
        else {
            const gi1 = ii + i1 + perm[jj + j1 + perm[kk + k1 + perm[ll + l1]]];
            t1 *= t1;
            n1 = t1 * t1 * (permGrad4x[gi1] * x1 + permGrad4y[gi1] * y1 + permGrad4z[gi1] * z1 + permGrad4w[gi1] * w1);
        }
        let t2 = 0.6 - x2 * x2 - y2 * y2 - z2 * z2 - w2 * w2;
        if (t2 < 0)
            n2 = 0.0;
        else {
            const gi2 = ii + i2 + perm[jj + j2 + perm[kk + k2 + perm[ll + l2]]];
            t2 *= t2;
            n2 = t2 * t2 * (permGrad4x[gi2] * x2 + permGrad4y[gi2] * y2 + permGrad4z[gi2] * z2 + permGrad4w[gi2] * w2);
        }
        let t3 = 0.6 - x3 * x3 - y3 * y3 - z3 * z3 - w3 * w3;
        if (t3 < 0)
            n3 = 0.0;
        else {
            const gi3 = ii + i3 + perm[jj + j3 + perm[kk + k3 + perm[ll + l3]]];
            t3 *= t3;
            n3 = t3 * t3 * (permGrad4x[gi3] * x3 + permGrad4y[gi3] * y3 + permGrad4z[gi3] * z3 + permGrad4w[gi3] * w3);
        }
        let t4 = 0.6 - x4 * x4 - y4 * y4 - z4 * z4 - w4 * w4;
        if (t4 < 0)
            n4 = 0.0;
        else {
            const gi4 = ii + 1 + perm[jj + 1 + perm[kk + 1 + perm[ll + 1]]];
            t4 *= t4;
            n4 = t4 * t4 * (permGrad4x[gi4] * x4 + permGrad4y[gi4] * y4 + permGrad4z[gi4] * z4 + permGrad4w[gi4] * w4);
        }
        // Sum up and scale the result to cover the range [-1,1]
        return 27.0 * (n0 + n1 + n2 + n3 + n4);
    };
}
/**
 * Builds a random permutation table.
 * This is exported only for (internal) testing purposes.
 * Do not rely on this export.
 * @private
 */
function buildPermutationTable(random) {
    const tableSize = 512;
    const p = new Uint8Array(tableSize);
    for (let i = 0; i < tableSize / 2; i++) {
        p[i] = i;
    }
    for (let i = 0; i < tableSize / 2 - 1; i++) {
        const r = i + ~~(random() * (256 - i));
        const aux = p[i];
        p[i] = p[r];
        p[r] = aux;
    }
    for (let i = 256; i < tableSize; i++) {
        p[i] = p[i - 256];
    }
    return p;
}

let seed=817;return createNoise2D(()=>((seed=seed*16807%2147483647)/2147483647))})();

const map=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join('')
const g=(x,y,s,r=0,k=1)=>'<g transform="translate('+x+' '+y+') rotate('+r+') scale('+k+')">'+s+'</g>'
const c=(x,y,r,col,z='')=>'<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+col+'" '+z+'/>'
const e=(x,y,w,h,col,z='')=>'<ellipse cx="'+x+'" cy="'+y+'" rx="'+w+'" ry="'+h+'" fill="'+col+'" '+z+'/>'
const box=(x,y,w,h,col,r=0,z='')=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="'+r+'" fill="'+col+'" '+z+'/>'
const path=(d,col,st='none',w=1,z='')=>'<path d="'+d+'" fill="'+col+'" stroke="'+st+'" stroke-width="'+w+'" stroke-linejoin="round" stroke-linecap="round" '+z+'/>'
const line=(d,col,w=1,z='')=>path(d,'none',col,w,z)
const unit=(i,s)=>'<g class="unit" data-unit="'+i+'">'+s+'</g>'
const spark=(x,y,k=1,col='#ffe4a2')=>g(x,y,path('M0-10 Q1-1 8 0 Q1 1 0 10 Q-1 1-8 0 Q-1-1 0-10',col),0,k)

const [ideas,titles]=[[["حيّ النور","أنِر حيّك","لكل صلاة بيت يضيء","اكتمل نور الحيّ","خمس نوافذ مضيئة في حيّ قديم. تقدر تعرف البيوت الباقية حتى من بعيد.","#252857","#fff2d1","#241e38","#fff4df","#ffcf83","#402541"],["ليلة الملعب","خمس تسديدات","مع كل صلاة تهتزّ الشباك","اكتملت الخماسية","سجّل صلاة وشاهد الكرة تسكن الشباك.","#0a1e39","#f9ffff","#0c2335","#f1fff5","#b8f969","#082734"],["رحلة الكواكب","رحلة الكواكب","خمس محطات تنتظر الاكتشاف","اكتشفت الكواكب الخمسة","كل صلاة تكشف شكل كوكب على مسار الرحلة، من الفجر حتى العشاء.","#171533","#f2ecff","#221f43","#f4f0ff","#d4c1ff","#251942"],["غوّاص الكنوز","أسرار الأعماق","كل صلاة تفتح صندوق كنز","وجدت الكنوز الخمسة","الغواصة تضيء طريقها بين الشعاب، ومع كل صلاة يظهر كنز.","#0884a7","#f6ffff","#062d49","#f0ffff","#55eed7","#042742"],["طائرات الورق","لوّن السماء","كل صلاة تلوّن طائرة في السماء","امتلأت سماؤك بالألوان","تملأ الصلاة طائرتها بلون جديد، وتبقى الطائرات الأخرى محدّدة بخط متقطّع.","#bce8fb","#153e5d","#fffef8","#174553","#086b76","#fff"],["قمّة اليوم","خطوة إلى القمّة","ارفع راية لكل صلاة في طريقك","رفعت الرايات الخمس","مشهد لعبة مرسوم بالمربعات. تتحرك الشخصية حسب العدد وتبقى الرايات مرتبطة بصلواتها.","#332e67","#fff2cc","#231e42","#fff4df","#ffd27e","#352641"],["ليلة الجمعة","مآذن النور","أضئ مئذنة مع كل صلاة","أضاءت المآذن الخمس","لكل مئذنة مصباح يضيء عند تسجيل الصلاة.","#102e42","#ffedbf","#fdf6e6","#153845","#12665e","#fff"],["رفاق الزمرد","أيقظ رفاقك","كل صلاة توقظ زمردة صغيرة","صحا الرفاق الخمسة","لها وجه وابتسامة، وتستيقظ كل واحدة عند تسجيل صلاتها.","#d8f6eb","#075749","#fffcf5","#163e3a","#007c68","#fff"],["حلبة الانطلاق","جاهز للانطلاق؟","كل صلاة تضيء إشارة على الحلبة","انطلقت سيارتك","عند اكتمال الإشارات الخمس تنطلق سيارة السباق في جولة احتفال.","#171b30","#fff6e4","#161928","#fff6ed","#ffb33f","#261830"],["رحلة الإبحار","أبحر يا عمر","أكمل أشرعة سفينتك الخمسة","اكتملت الأشرعة","لكل صلاة شراع يتلوّن حتى تكتمل السفينة.","#d6eeef","#174654","#fffaf0","#173e50","#b04432","#fff"]],["الأول","الثاني","الثالث","الرابع","الخامس","السادس","السابع","الثامن","التاسع","العاشر"]],count=a=>a.filter(Boolean).length
const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)], num=n=>String(n).replace(/\d/g,x=>'٠١٢٣٤٥٦٧٨٩'[x])
const prayers=['الفجر','الظهر','العصر','المغرب','العشاء'],state=Array.from({length:10},()=>Array(5).fill(false))
let day=0,logo=0,paused=false,time=0,last=performance.now(),animations=[],limit=0,job=null,ambient=0
const world=$('#world'),dlg=$('dialog'),icons=['M3 17H21M12 3V6M4 8L6 10M20 8L18 10M6 17A6 6 0 0 1 18 17M7 21H17','M12 2V4M12 20V22M2 12H4M20 12H22M5 5L6 6M18 18L19 19M5 19L6 18M19 5L18 6M17 12A5 5 0 1 1 7 12A5 5 0 1 1 17 12','M3 17H21M12 4V6M5 8L6 9M18 9L19 8M7 17A5 5 0 0 1 17 17M5 21H19','M3 15H21M6 15A6 6 0 0 1 18 15M12 2V5M4 6L6 8M18 8L20 6M5 19H19','M19 16A9 9 0 0 1 8 4A9 9 0 1 0 19 16ZM17 3V9M14 6H20']
const icon=d=>'<svg width="21" height="21" viewBox="0 0 24 24">'+line(d,'currentColor',1.8)+'</svg>'
const marks=['سَكينة','طيّ السجادة','منارة','حرف الصاد','نجم القبلة','الهلال والباب','صفوف','رَوضة']
function mark(j,n=5){
 const C='currentColor',p=d=>path(d,C),l=(d,w=2.3)=>line(d,C,w),o=(i,a)=>'<g opacity="'+(n>i?1:.38)+'">'+a+'</g>'
 const star=(x,y,k)=>spark(x,y,k,C)
 const shapes=[
 ()=>p('M0 -23C-1 -12 -20 -9 -20 5C-20 16 -11 22 0 22Q-13 16 -13 6C-13 -2 -4 -5 0 -13C4 -5 13 -2 13 6Q13 16 0 22C11 22 20 16 20 5C20 -9 1 -12 0 -23Z')+o(0,star(0,4,.95))+o(1,l('M-8 3Q-10 10 -4 14',2))+o(2,l('M8 3Q10 10 4 14',2))+o(3,p('M-3 18L0 15L3 18L0 21Z'))+o(4,star(14,-16,.55)),
 ()=>p('M-18 -9L0 -21L18 -9V17L0 7L-18 17ZM-12 -6V7L0 0L12 7V-6L0 -14Z').replace('<path','<path fill-rule="evenodd"')+map(5,i=>o(i,l('M'+(i*8-16)+' '+(15-4*(2-Math.abs(i-2)))+'v5',3)))+star(0,-6,.5),
 ()=>p('M-4 -10L1 -16L6 -10ZM-7 -7H9L5 -3H-3ZM-3 -1H5L7 16L1 20L-5 16Z')+l('M1 -21v4',2)+o(0,l('M-10 -12L-16 -16'))+o(1,l('M12 -12L18 -16'))+o(2,l('M-12 -5H-20'))+o(3,l('M13 -5H21'))+o(4,p('M-21 8Q-15 1 -9 0V15L-21 10ZM11 0Q18 2 22 8L11 15Z')),
 ()=>p('M-19 0Q-20 10 -12 10Q-7 10 -7 4V-1L-3 -4V1Q4 -12 12 -12C24 -12 24 8 12 8H-3Q-5 17 -14 16Q-25 14 -19 0ZM1 3H11C18 3 17 -7 12 -7Q7 -7 1 3Z').replace('<path','<path fill-rule="evenodd"')+o(0,star(-7,-12,.75))+map(4,i=>o(i+1,g(2+5*i,14,box(-1.6,-1.6,3.2,3.2,C),45))),
 ()=>map(5,i=>o(i,g(0,0,p('M0 -23L7 -10L0 -5L-7 -10ZM0 -16L-2 -11L0 -9L2 -11Z').replace('<path','<path fill-rule="evenodd"'),i*72)))+star(0,0,.43),
 ()=>p('M7 -21A22 22 0 1 0 22 6Q15 17 2 13C-14 7 -12 -15 7 -21Z')+o(0,star(14,-13,.78))+o(1,p('M0 6V-2Q0 -6 6 -10Q12 -6 12 -2V8L9 9V-2Q9 -4 6 -6Q3 -4 3 -2V8Z'))+map(3,i=>o(i+2,c(-14+i*4,8+i*3,1.3,'#d4af66'))),
 ()=>map(5,i=>o(i,g((i-2)*8,Math.abs(i-2)*4,p('M-3 -9L0 -13L3 -9V6L0 10L-3 6Z'))))+l('M-20 18L0 10L20 18',2.7)+star(0,-19,.49),
 ()=>map(5,i=>o(i,g(0,0,p('M0 -4C-10 -9 -7 -17 0 -23C7 -17 10 -9 0 -4ZM0 -8Q4 -12 0 -18Q-3 -11 0 -8Z').replace('<path','<path fill-rule="evenodd"'),i*72)))+c(0,0,2.4,C)
 ]
 return '<svg aria-hidden="true" viewBox="-25 -25 50 50">'+shapes[j]()+'</svg>'
}

function popup(mode){
 dlg.innerHTML='<h2>'+(mode?'جرّب شعار صلاتي':'اختر عالم اليوم')+'<button aria-label="إغلاق">×</button></h2>'+(mode?map(marks.length,i=>'<button class="option '+(i===logo?'selected':'')+'" data-id="'+i+'">'+mark(i)+'<b>صلاتي</b>'+marks[i]+'</button>'):'<section>'+map(10,i=>'<button class="'+(i===day?'selected':'')+'" data-id="'+i+'">'+num(i+1)+' · '+ideas[i][0]+'</button>')+'</section>')+'<p>'+(mode?'جرّب الشعار على أي مشهد. تتغيّر تفاصيله مع كل صلاة.':'تجربة محلية. تبقى اختياراتك حتى تغلق الصفحة أو تحدّثها.')+'</p>'
 dlg.onclick=e=>{const b=e.target.closest('button');if(!b&&e.target!==dlg)return;dlg.close();if(b?.dataset.id!=null){if(mode){logo=+b.dataset.id;ui()}else go(+b.dataset.id)}}
 dlg.showModal()
}
ideas[7][0]='الرفاق الخمسة';ideas[7][2]='كل صلاة توقظ رفيقًا';ideas[6][0]='مآذن النور';ideas[0][1]='أنِــر حيّــك';ideas[4][1]='لــوّن السمــاء';ideas[9][1]='أبحــر يا عمر'
$('#logos').innerHTML=icon('M3 6H9M15 6H21M3 18H11M17 18H21M15 6A3 3 0 1 1 9 6A3 3 0 1 1 15 6M17 18A3 3 0 1 1 11 18A3 3 0 1 1 17 18')
$('#brand').onclick=$('#logos').onclick=()=>popup(true);$('#choose').onclick=()=>popup(false)
$('#next').onclick=()=>go((day+1)%10);$('#prev').onclick=()=>go((day+9)%10)
$('#row').innerHTML=map(5,i=>'<button data-i="'+i+'"><i></i>'+prayers[i]+'</button>')
$('#row').onclick=e=>{let b=e.target.closest('button');if(b)toggle(+b.dataset.i)}
function ui(){
 const a=state[day],n=count(a),next=a.indexOf(false),d=ideas[day]
 $('#brand').innerHTML=mark(logo,n)+'صَلاتــي'
 $('#choose').textContent='اليوم '+titles[day]+' ⌄'
 $('h1').textContent=n===5?d[3]:d[1];$('#desc').textContent=n===5?'أتممت صلوات اليوم الخمس':d[2]
 $('#score').textContent=num(n)+' من ٥'
 $('#primary').textContent=n===5?'↻  أعد مشهد الاكتمال':'سجّل صلاة '+prayers[next]
 $$('#row button').forEach((b,i)=>{b.className=a[i]?'on':i===next?'next':'';b.setAttribute('aria-pressed',a[i]);b.firstChild.innerHTML=icon(a[i]?'M4 12L10 18L21 6':icons[i])})
}

const canvas=document.createElement('canvas'),ctx=canvas.getContext('2d',{alpha:false}),{sin,cos,PI,abs,max,min,pow,sqrt}=Math,TAU=PI*2
world.replaceChildren(canvas)
let W,H,L,R,T,B,S,O,X,Y,t=0,F=-100,A=state[0],hits=[],stamps=[],finish=-100,undo=-100,latest=4,prevCount=0,transition=-100
const rand=i=>abs(sin(i*913.71+3.8)*47215)%1,cl=x=>min(1,max(x,0)),sm=x=>cl(x)**2*(3-2*cl(x)),mix=(a,b,p)=>a+(b-a)*p,step=(x,a,b)=>sm((x-a)/(b-a)),pulse=(x,a,b,c,d)=>step(x,a,b)*(1-step(x,c,d)),age=i=>t-stamps[i],v=i=>lanes[i].p,
times=(n,f)=>{for(let i=0;i<n;i++)f(i)}
function group(x,y,fn,r=0,sx=1,sy=sx,alpha=1){if(alpha<=0)return;ctx.save();ctx.translate(x,y);if(r)ctx.rotate(r);ctx.scale(sx,sy);ctx.globalAlpha*=cl(alpha);fn();ctx.restore()}
function fade(a,fn){group(0,0,fn,0,1,1,a)}
function ink(f,stroke,w=1){if(f){ctx.fillStyle=f;ctx.fill()}if(stroke){ctx.strokeStyle=stroke;ctx.lineWidth=w;ctx.stroke()}}
function oval(x,y,w,h,f,s,l){ctx.beginPath();ctx.ellipse(x,y,max(.001,w),max(.001,h),0,0,TAU);ink(f,s,l)}
function dot(x,y,r,f,s,w){oval(x,y,r,r,f,s,w)}
function rect(x,y,w,h,f,r=0,s,l){ctx.beginPath();ctx.roundRect(x,y,w,h,r);ink(f,s,l)}
function poly(p,f,s,w){ctx.beginPath();ctx.moveTo(p[0],p[1]);for(let i=2;i<p.length;i+=2)ctx.lineTo(p[i],p[i+1]);if(f)ctx.closePath();ink(f,s,w)}
function pen(p,s,w=1){poly(p,null,s,w)}
function curve(p,s,w=1,f){ctx.beginPath();ctx.moveTo(p[0],p[1]);for(let i=2;i<p.length;i+=4)ctx.quadraticCurveTo(...p.slice(i,i+4));ink(f,s,w)}
function stops(a,cols){cols.forEach((c,i)=>a.addColorStop(i/(cols.length-1),c));return a}
const lin=(y,h,...c)=>stops(ctx.createLinearGradient(0,y,0,h),c),rad=(x,y,r,...c)=>stops(ctx.createRadialGradient(x,y,0,x,y,r),c)
function halo(x,y,r,col='#ffca54',a=.7){fade(a,()=>dot(x,y,r,rad(x,y,r,col,col+'55',col+'00')))}
function sky(...c){rect(L-1,T-1,W+2,H+2,lin(T,B,...c))}
function base(y,...c){rect(L-2,y,W+4,B-y+4,lin(y,B,...c))}
function hit(i,x,y,r=32){hits.push([i,x,y,r])}
function findHit(e){let x=(e.clientX-X)/S,y=(e.clientY-Y)/S;return hits.map(([i,a,b,r])=>[i,Math.hypot(x-a,y-b)/r]).sort((a,b)=>a[1]-b[1]).find(p=>p[1]<=1)?.[0]}
canvas.onclick=e=>{let i=findHit(e);if(i!=null)toggle(i)}
canvas.onpointermove=e=>canvas.style.cursor=findHit(e)!=null?'pointer':''
function gleam(x,y,r,col='#fff9cb'){poly([x-r,y,x-r*.18,y-r*.17,x,y-r*1.35,x+r*.18,y-r*.17,x+r,y,x+r*.18,y+r*.17,x,y+r*1.35,x-r*.18,y+r*.17],col)}
function stars(a=1){fade(a,()=>times(Math.ceil(W*.42),i=>{let x=L+rand(i)*W,y=T+rand(i+355)*(190-T);fade(.56+.4*sin(i+1.7*t),()=>i%18?dot(x,y,.35+rand(4*i)*.9,'#fffbec'):gleam(x,y,2.5))}))}
function clouds(y=0){times(10,i=>{let x=L-100+(rand(i+9)*(W+200)+t*(2+i%4))%(W+200);group(x,y+rand(i)*165,()=>{ctx.beginPath();ctx.moveTo(-64,8);ctx.bezierCurveTo(-66,-6,-46,-13,-33,-12);ctx.bezierCurveTo(-25,-46,12,-43,21,-22);ctx.bezierCurveTo(37,-29,45,-9,46,-8);ctx.bezierCurveTo(57,-8,68,2,66,8);ink(lin(-35,12,'#fff','#ffffff98'))},0,.5+rand(i+21),.36+rand(i)/2,.13+rand(i)*.38)})}
function ridge(y,a,c,seed=0){let p=[L-5,B+5];for(let x=L-5;x<R+28;x+=18)p.push(x,y+a*(sin(x/41+seed)*.62+rand(x+seed)*.58));poly([...p,R+28,B+5],c)}
function sprinkle(x,y,dt,col='#ffdb77',n=20,r=65){if(dt<0||dt>1.8)return;times(n,i=>{let p=cl((dt-rand(i)*.27)/1.24),b=i*2.4,d=r*(1-(1-p)**3)*(.34+rand(i+1)*.69);fade(sin(PI*p)**.65,()=>gleam(x+cos(b)*d,y+sin(b)*d+28*p*p,1+rand(i+5)*3,i%2?col:'#fff'))})}
function party(dt){if(dt<0||dt>3.5)return;times(115,i=>{let f=cl((dt-rand(i)*.84)/2.6),x=(i%2?395:5)+(i%2?-1:1)*f*(80+rand(i+72)*360),y=231-(440+rand(i)*451)*f+660*f*f;group(x,y,()=>rect(-2,-4,4,8,['#ffda51','#fe6453','#73f7ef','#fff7d2'][i%4],1),i+f*14,cos(f*14+i),1,1-step(f,.64,1))})}
function layout(){
 ui();let h=$('h1'),span=document.createElement('span');span.textContent=h.textContent;h.replaceChildren(span);h.style.fontSize=''
 if(span.offsetWidth>h.clientWidth*.92)h.style.fontSize=parseFloat(getComputedStyle(h).fontSize)*h.clientWidth*.92/span.offsetWidth+'px'
 let top=innerHeight<=500?48:$('#title').offsetTop+$('#title').offsetHeight+5,bot=$('footer').getBoundingClientRect().top-6
 let d=day===8?devicePixelRatio:min(devicePixelRatio,2,2200/innerWidth);S=max(.1,min(innerWidth/405,(bot-top)/310))
 X=innerWidth/2-200*S;Y=(top+bot)/2-150*S;W=innerWidth/S;H=innerHeight/S;L=-X/S;T=-Y/S;B=T+H;R=L+W
 if(canvas.width!==Math.round(innerWidth*d)||canvas.height!==Math.round(innerHeight*d)){canvas.width=Math.round(innerWidth*d);canvas.height=Math.round(innerHeight*d)}
 ctx.setTransform(d*S,0,0,d*S,d*X,d*Y);ctx.lineCap='round';ctx.lineJoin='round'
}
const E=TWEEN.Easing,wind=window.fieldNoise
let netMotion;let lanes=[],playing=new Map(),sunClock,subDrive,runner,oldSky=0
let slow=matchMedia('(prefers-reduced-motion: reduce)').matches
const profile=[
 [.57,0,E.Cubic.Out],[.73,.16,E.Quadratic.Out],[.78,.43,E.Sinusoidal.InOut],
 [.77,.61,E.Cubic.InOut],[1.06,0,E.Sinusoidal.InOut],[.49,.48,E.Cubic.Out],
 [.6,0,E.Cubic.Out],[.45,.18,E.Sinusoidal.Out],[.32,0,E.Quadratic.Out],[1.02,0,E.Sinusoidal.InOut]
]
function drive(o,dest,duration,delay=0,ease=E.Cubic.InOut,at=t){
 let key=o.key+'_'+Object.keys(dest).join('_')
 playing.get(key)?.stop()
 let tw=new TWEEN.Tween(o).to(dest,Math.max(1,duration*1000)).delay(Math.max(0,delay*1000)).easing(ease).start(at*1000)
 playing.set(key,tw)
 return tw
}
function advance(){
 for(let i=0;i<lanes.length;i++){
 let l=lanes[i]
 if(l.foldAt&&t>=l.foldAt&&!A[i]){
 const due=l.foldAt
 l.foldAt=0
 const old=playing.get(l.key+'_p')
 if(old)old.update(due*1000,false)
 drive(l,{p:0},.86,0,E.Sinusoidal.InOut,due)
 }
 }
 if(subDrive&&subDrive.end&&t>=subDrive.end&&!subDrive.released){subDrive.released=true;subDrive.strength=1;drive(subDrive,{strength:0},1.46,0,E.Sinusoidal.InOut,subDrive.end)}
 for(const [key,a] of playing)if(!a.update(t*1000,false))playing.delete(key)
}
function initMotion(){
 playing.clear()
 lanes=A.map((on,i)=>({key:'p'+i,p:+on,route:+on}))
 netMotion={key:'net',cup:+(count(A)===5),floor:+(count(A)===5)};runner={key:'run',level:max(0,count(A)-1)}
 let d=+(count(A)===5)
 sunClock={key:'sky',light:d,rise:d,move:d}
 subDrive={key:'sub',x:168,cx:208,cy:222,strength:0}
}
function retarget(i){
 let [sec,delay,ease]=profile[day],l=lanes[i],target=+A[i],dist=abs(l.p-target)
 let queued=day===9&&t-cruise<5.97
 let wait=queued?max(0,cruise+5.97-t):(target&&l.p<.01?delay:0)
 if(queued){
 l.foldAt=target?0:cruise+5.97
 if(!target)return
 wait=0
 }else l.foldAt=0
 drive(l,{p:target},(target?sec:sec*.85)*max(.25,sqrt(dist)),wait,target?ease:E.Sinusoidal.InOut)
 if(day===2)drive(l,{route:target},target?1:.72,0,E.Sinusoidal.InOut)
}
function skyMotion(){
 let on=+(count(A)===5)
 drive(sunClock,{move:on},on?1.38:1.2,on?.54:sunClock.rise*.77,E.Sinusoidal.InOut)
 drive(sunClock,{rise:on},on?1.74:.91,on?1.76*(1-sunClock.move):0,E.Sinusoidal.InOut)
 drive(sunClock,{light:on},on?2.06:1.48,on?1.23*(1-sunClock.light):0,E.Sinusoidal.InOut)
}
function focusSub(){
 let x=348-latest*74,y=[218,263,208,259,215][latest]
 drive(subDrive,{x:cl((x-49)/305)*195+84,cx:x,cy:y},.68,0,E.Sinusoidal.InOut)
 let tw=drive(subDrive,{strength:1},.61,0,E.Sinusoidal.InOut)
 subDrive.released=false;subDrive.end=t+1.62
}
function netDrop(){
 let a=+(count(A)===5)
 drive(netMotion,{floor:a},.59,a?1:0,a?E.Quadratic.In:E.Sinusoidal.InOut)
 drive(netMotion,{cup:a},a?.63:.32,a?1.54:0,a?E.Back.Out:E.Sinusoidal.InOut)
}
function replay(){
 initMotion()
 lanes[latest].p=0;lanes[latest].route=0;if(day===1){netMotion.floor=netMotion.cup=0;netDrop()}
 retarget(latest)
 if(day===9){drive(lanes[latest],{p:1},1.02,0,E.Sinusoidal.InOut)}
 if(day===0||day===6){Object.assign(sunClock,{light:0,move:0,rise:0});skyMotion()}
 if(day===3)focusSub()
 if(day===5){runner.level=3;drive(runner,{level:4},.84,0,E.Sinusoidal.InOut)}
}
function sceneCut(next){
 if(slow)return
 const ghost=document.createElement('canvas')
 ghost.width=canvas.width;ghost.height=canvas.height
 ghost.getContext('2d').drawImage(canvas,0,0)
 ghost.style.cssText='position:absolute;inset:0;pointer-events:none;width:100%;height:100%'
 world.append(ghost)
 let dir=(next-day+10)%10===9?-1:1
 ghost.animate([{opacity:1,transform:'translateX(0)'},{opacity:0,transform:'translateX('+dir*3+'%)'}],{duration:410,easing:'cubic-bezier(.22,.61,.36,1)'}).onfinish=()=>ghost.remove()
 $('#title').animate([{opacity:.25,transform:'translateY(7px)'},{opacity:1,transform:'none'}],{duration:400,easing:'ease-out'})
}
function feedback(ids){
 if(slow)return
 ids.forEach(i=>{let el=$$('#row button')[i].firstChild
 el.animate([{transform:'scale(1)'},{transform:'scale(.85)',offset:.22},{transform:'scale('+(A[i]?1.16:1.04)+')',offset:.64},{transform:'scale(1)'}],{duration:425,easing:'ease-out'})
 })
 $('#score').animate([{transform:'translateY(3px)',opacity:.45},{transform:'none',opacity:1}],{duration:260})
 if(prevCount===5||count(A)===5)$('#title').animate([{opacity:.24,transform:'translateY(5px)'},{opacity:1,transform:'none'}],{duration:470,easing:'ease-out'})
}


let cruise=-100
function go(i){
 if(lanes.length&&day!==i)sceneCut(i);
 cruise=-100
 day=i;A=state[i];stamps=Array(5).fill(-100);finish=count(A)===5?t-30:Infinity;undo=transition=-100;latest=4;initMotion()
 let light=[4,7,9].includes(day),style=document.body.style
 style.setProperty('--ink',light?'#113957':'#fff9ed');style.setProperty('--glass',light?'#ffffff66':'#05152b50');style.setProperty('--accent',['#ffcf7f','#d4ff73','#dac5ff','#6dffe6','#84f1df','#ffe079','#ffdf89','#71f5c6','#ffbe5e','#95e9f5'][day]);layout()
}
function change(ids){
 advance();prevCount=count(A);transition=t;if(prevCount===5)undo=t
 for(let i of ids){A[i]=!A[i];stamps[i]=t;latest=i}
 if(day===9&&t-cruise<5.97){
 for(let i of ids)stamps[i]=A[i]?t-10:cruise+5.97
 finish=cruise
 }else{
 finish=count(A)===5?t:Infinity
 if(day===9&&count(A)===5)cruise=t
 }
 for(let i of ids)retarget(i)
 if(day===1)netDrop();if(day===5)drive(runner,{level:max(0,count(A)-1)},.86,0,E.Sinusoidal.InOut)
 if(day===3)focusSub()
 if(day===0||day===6)skyMotion()
 layout()
 feedback(ids)
}
function toggle(i){change([i])}
$('#reset').onclick=()=>{if(count(A))change([0,1,2,3,4].filter(i=>A[i]))}
$('#primary').onclick=()=>{let i=A.indexOf(false);if(i===-1){if(day===9){if(t-cruise<5.97)return;cruise=t}finish=t;stamps[latest]=t;transition=t;prevCount=4;replay()}else toggle(i)}
function sunrise(m){
 const {light,move,rise}=sunClock
 sky('#07142e',m?'#0a4161':'#30295b',m?'#50a9aa':'#cf695a','#161a40');stars(1-light)
 fade(light,()=>{sky('#185381','#48b7ee','#ffe4a9','#fff0c8');clouds(-6)})
 let mx=72+move*155,my=38+move*195-22*sin(move*PI)
 halo(mx,my,58,'#9ad5ff',.28)
 group(mx,my,()=>{ctx.beginPath();ctx.arc(0,0,20,-1.58,1.0,true);ctx.bezierCurveTo(-9,15,-14,-12,0,-20);ink('#fff0c1')},-.32)
 let sx=72+146*(1-rise),sy=38+185*(1-rise)-24*sin(PI*rise)
 fade(pulse(F,1.4,2.08,2.41,3.95),()=>{
 for(let k=0;k<14;k++)group(sx,sy,()=>poly([-4,0,4,0,23,210,-15,210],lin(0,210,'#ffe9a354','#ffd77900')),k*TAU/14+t*.07)
 })
 halo(sx,sy,89,'#ffdc73');dot(sx,sy,22,'#fff7c4')
 fade(light,()=>times(5,i=>{let x=L-50+(t*17+i*22)%(W+60),y=59+sin(i*8)*16;curve([x-7,y,x-3,y-2+3*sin(t*4+i),x,y+3,x+4,y-2+3*sin(t*4+i),x+8,y],'#18375e',1.2)}))
 function town(daytime){
 const tone=daytime?['#92becb','#789eae','#587e95','#45637c']:['#39466b','#2a365a','#182849','#101e36']
 ridge(138,28,tone[0],2)
 for(let row=0;row<3;row++){
 let w=[16,25,34][row]
 for(let h=Math.floor(L/w)-1;h<=R/w+1;h++){
 let i=h+row*93,x=h*w+row*5,y=118+row*40-rand(i+37)*50+sin(h*1.8)*11
 let color=daytime?[['#8ea9b9','#9fb9c7'],['#69899e','#7e9fb0'],['#507488','#55738c']][row][h&1]:tone[row+1]
 rect(x,y,w+1,265-y,color);rect(x+w*.7,y,w*.3,255-y,'#081b3e26')
 rect(x+2,y-3,w*.7,4,color)
 if(h%4===0){rect(x+w*.25,y-10,w*.4,10,color);pen([x+w*.47,y-10,x+w*.47,y-23],color,1.3);if(!daytime)dot(x+w*.47,y-23,1.1,'#ffb377')}
 if(h%5===2){oval(x+w/2,y-3,w*.31,9,color);pen([x+w/2,y-9,x+w/2,y-17],color)}
 for(let b=0;b<6;b++)for(let k=0;k<3;k++){
 let lit=rand(b*7+i*37+k)>.42
 rect(x+2+k*w*.27,y+5+b*9,w*.135,4,daytime?(lit?'#30455c70':'#cce4ec80'):(lit?'#ffd390be':'#7185a447'),.6)
 }
 }
 }
 base(250,daytime?(m?'#e7ceb1':'#a99b90'):(m?'#5e5260':'#29243c'),daytime?(m?'#a18575':'#665f63'):'#09172a')
 if(!m){for(let y=263;y<min(B,426);y+=14)pen([L,y,R,y],'#04132b25',1);for(let x=L-200;x<R+200;x+=33)pen([x,250,x+(x-200)*.8,402],'#0b213125')}
 }
 town(false);fade(light,()=>town(true))
 function arch(x,y,r,h,c){ctx.beginPath();ctx.moveTo(x-r,y+h);ctx.lineTo(x-r,y);ctx.quadraticCurveTo(x-r,y-r*.7,x,y-r*1.35);ctx.quadraticCurveTo(x+r,y-r*.7,x+r,y);ctx.lineTo(x+r,y+h);ink(c)}
 times(5,i=>{
 let x=200+(2-i)*75,y=(m?[143,99,44,99,143]:[183,141,102,141,183])[i],p=v(i,.6),shine=p*(1-light)*(1+.22*pulse(age(i),.14,.36,.39,.85))
 hit(i,x,y+12,37)
 if(!m){
 let b=y-32
 rect(x-35,b,70,260-b,lin(b,260,'#754956','#352440'),2)
 fade(light+p*.45,()=>rect(x-35,b,70,260-b,lin(b,260,'#eab77c','#a45845')))
 rect(x+23,b,12,260-b,'#31214440')
 times(6,h=>rect(x-35+h*12,b-9,9,11,'#97595a',1))
 pen([x-34,b+5,x+33,b+5],'#eeb77b',3);times(5,h=>poly([x-31+h*13,b+10,x-26+h*13,b+16,x-21+h*13,b+10],'#ecbd8755'))
 arch(x,y+11,20,30,'#321e36');arch(x,y+11,16,26,'#100f25')
 fade(p,()=>arch(x,y+11,16,26,lin(y-7,y+36,'#fff7c6','#ffb44f')))
 pen([x,y-8,x,y+38],p>.45?'#c57738':'#45304a',2);pen([x-16,y+11,x+16,y+11],p>.45?'#c57738':'#45304a',2)
 rect(x-23,y+39,46,5,'#34223b',2)
 if(y<155)arch(x,237,12,24,'#492c40')
 fade(shine*.58,()=>{poly([x-15,y+37,x+15,y+37,x+36,274,x-36,274],lin(y+35,274,'#ffcd7680','#ffc36322'));oval(x,274,36,5,'#ffd68c65')})
 }else{
 poly([x-13,252,x-8,y+15,x+8,y+15,x+14,252],'#90b4b5')
 rect(x+1,y+15,7,230-y,'#376077');rect(x-17,y-14,34,32,'#0f2946',3)
 times(3,h=>{arch(x-10+h*10,y-4,3.5,17,'#315069');fade(p,()=>arch(x-10+h*10,y-4,3.5,17,'#fff3ab'))})
 rect(x-20,y+15,40,5,'#d9ac65',2);rect(x-19,y-17,38,4,'#ffe1a0')
 arch(x,y-19,14,2,'#348384');pen([x,y-35,x,y-44],'#ffd57c',2);dot(x,y-44,2,'#ffdf91')
 rect(x-9,y+35,18,4,'#d9ac65',1)
 }
 halo(x,y+6,64,'#ffbf4d',shine*(.7+.06*sin(i+t*3)))
 if(A[i])sprinkle(x,y,age(i),'#ffdf8e',13,42);else if(age(i)<.65)fade(1-age(i)/.65,()=>gleam(x,y+5,9*(1-age(i)/.65)))
 })
 if(m){
 const stone=(x,y,w,h)=>{rect(x,y,w,h,'#39435c');fade(light,()=>rect(x,y,w,h,'#ecdaba'))}
 const trim=(x,y,w,h)=>{rect(x,y,w,h,'#746052');fade(light,()=>rect(x,y,w,h,'#b19272'))}
 for(let x=L-25;x<R+22;x+=26){stone(x,222,27,31);arch(x+13,236,8,17,'#1a273d');trim(x,220,26,3)}
 for(let [x,y,r] of [[93,218,46],[307,218,46],[200,191,58]]){
 stone(x-r,y,r*2,253-y)
 arch(x,y-4,r-2,5,lin(y-r*1.4,y,'#53b6a7','#0c5361'))
 for(let k=-2;k<=2;k++)curve([x,y-4-(r-2)*1.35,x+k*r*.39,y-r*.72,x+k*r*.39,y-5],'#f5d69750',1.3)
 pen([x,y-r*1.35,x,y-r*1.35-10],'#ffcc6c',1.6);dot(x,y-r*1.35-10,2.2,'#fce4aa')
 trim(x-r-2,y,r*2+4,4)
 for(let h=-2;h<=2;h++){
 let xx=x+h*r*.385,yy=y+(r>50?24:17),b=r>50&&h===0?10:6
 arch(xx,yy,b+2,253-yy,'#957454')
 arch(xx,yy,b,253-yy,lin(yy-7,253,'#0e2335','#364455'))
 if(h===0){fade(1-light*.77,()=>arch(xx,yy+2,b-2,251-yy,lin(yy,253,'#ffe298','#d07e39')));pen([xx,yy-3,xx,253],'#784e32',1)}
 }
 }
 for(let h=0;h<4;h++){let x=48-6*h;stone(x,252+h*3,400-x*2,3);trim(x,254+h*3,400-x*2,1)}
 }
 function near(x,y,z){
 group(x,y,()=>{
 let c=light>.53?['#637c89','#8f7469','#516a7b'][Math.floor(rand(x)*3)]:'#12223c'
 rect(-37,0,74,148,c);rect(-41,-5,82,7,light>.53?'#557785':'#1b3050',1)
 rect(-22,-14,34,11,c);rect(-27,-17,42,4,c)
 times(3,r=>times(4,k=>{let j=9+r*30;rect(-31+17*k,j,10,16,'#0d2039',2);fade((1-light)*(.36+rand(x+k+r)*.57),()=>rect(-30+17*k,j+1,8,14,'#ffcb84',2));pen([-26+17*k,j,-26+17*k,j+15],c,1);rect(-33+k*17,j+15,14,2,'#08142270')}))
 rect(24,0,13,140,'#0e213833');rect(-37,31,74,3,'#f4c89238')
 if(rand(x)>.5)pen([26,0,26,-29,35,-33],c,2)
 else {rect(-12,-26,22,12,c,3);oval(-1,-26,11,3,c)}

 },0,z)
 }
 for(let i=0;i<W/78;i++){
 let x=L+36+i*78
 if(!m&&(x<33||x>367))near(x,237+rand(i)*23,1)
 else if(!m&&Math.abs(x-200)>61)near(x,313+rand(i+39)*34,.98)
 }
 if(!m){
 for(let side of [-1,1]){
 let x=200+side*68,y=336
 pen([x+7*side,y+95,x,y],'#4a3833',6)
 times(11,k=>{let a=k*TAU/11,dx=cos(a);curve([x,y,x+dx*20,y-19+sin(a)*14,x+dx*32,y+sin(a)*18+8],light>.5?'#195e4a':'#122c38',5)})
 }
 for(let side of [0,1]){let x=side?382:18
 pen([x,276,x,231,x+(side?-10:10),225],'#142742',3)
 let lx=x+(side?-10:10);rect(lx-5,224,10,5,'#1a3245',2);fade(1-light,()=>{halo(lx,230,24,'#ffdb74');oval(lx,229,4,2,'#ffe9b2')})}}
 if(m){
 for(let b=0;b<20;b++){
 let y=264+b*7+b*b*1.8;if(y>B)break
 pen([L,y,R,y],'#583d382f',.95)
 }
 for(let x=-26;x<=26;x++){pen([200+x*24,264,200+x*(24+(B-264)*.36),B],'#39273529',1)}
 for(let sign of [-1,1]){
 let x=200+sign*56
 poly([x,265,x+sign*7,265,x+sign*126,490,x+sign*109,490],'#8a63465c')
 for(let n=0;n<2;n++){
 let px=200+sign*(124+48*n),py=286+52*n
 oval(px+5,py+3,30,5,'#21243635')
 stoneFront(px,py)
 }
 }
 function stoneFront(x,y){
 rect(x-24,y-12,48,13,'#855f4c',2);rect(x-26,y-14,52,5,'#d8b691',1)
 for(let k=0;k<7;k++)dot(x-18+k*6,y-16,5+3*rand(k),'#265b49')
 pen([x,y-16,x,y-70],'#273346',3)
 rect(x-6,y-81,12,16,'#263446',2);rect(x-4,y-79,8,12,'#ffdd94',1)
 poly([x-9,y-81,x,y-88,x+9,y-81],'#253247')
 fade(1-light,()=>{halo(x,y-73,29,'#ffd47a',.8);oval(x,y+2,32,6,'#ffda6928')})
 }
 }
}
function stadium(){
 sky('#030d21','#113763','#19689a','#1a3852')
 const impact=(x,y)=>lanes.reduce((sum,l,i)=>{
 let dt=age(i)-.89
 if(!A[i]||dt<0||dt>1.5)return sum
 let radius=Math.hypot(x-334+i*67,y-(i%2?146:104))
 return sum+Math.exp(-dt*3.7-radius*.012)*sin(dt*21-radius*.016)*step(dt,0,.07)
 },0)
 times(2,i=>{let x=i?355:45;halo(x,35,81,'#b8faff',.6);group(x,35,()=>{rect(-36,-17,72,34,'#172840',4);times(24,k=>rect(-32+k%8*8.2,-12+Math.floor(k/8)*8.2,6.5,6.5,'#eeffff',1))},i?-.22:.22)})
 let cheer=pulse(F,.9,1.22,3.6,4.7)
 base(72,'#163766','#071328')
 for(let row=0;row<6;row++){
 let y=80+row*16.7
 rect(L,y+6,W,4,'#0c1c31')
 for(let h=Math.floor(L/10)-1;h<R/10+1;h++){
 let x=h*10+row%2*5,seed=row*67+h
 if((h+41)%14===0)continue
 let jump=abs(sin(6*t+seed*7.2))*(1.2+cheer*6),body=y-jump
 let jersey=['#b4edff','#1481bb','#4fc6be','#fff6da','#e9bc62','#3479a1'][Math.floor(rand(seed)*6)]
 if(cheer>.1||h%4===0)pen([x-4,body-7*cheer,x,body+2,x+4,body-7*cheer],jersey,1.55)
 rect(x-3.5,body-1,7,7,jersey,2);dot(x,body-4,2.5,['#bb7951','#f9ca8c','#774b37'][Math.abs(seed)%3])
 if(h%6===0)fade(cheer*max(0,sin(8*t+seed))**7,()=>gleam(x,y-7,6,'white'))
 }
 }
 for(let i=0;i<7;i++){
 let x=25+i*59,y=94+(i%3)*25,w=sin(t*4+i)*3
 pen([x,y+8,x+w,y-20],'#e5faff',1)
 curve([x+w,y-20,x+9,y-24+w,x+19,y-20-w,x+21,y-14,x+19,y-10-w,x+9,y-14+w,x+w,y-10],null,0,i%2?'#64f5c4':'#ffda60')
 }
 rect(L,173,W,10,'#083c59');times(Math.ceil(W/19),h=>rect(L+h*19,175,14,4,h%3?'#5edbc6':'#ffe999',1))
 
 base(182,'#0a945d','#086352','#052d30')
 for(let i=-8;i<=8;i+=2)poly([200+i*36,182,200+(i+1)*36,182,200+(i+1)*142,B,200+i*142,B],'#99ffb715')
 pen([L,220,R,220],'#e2ffdb95',2)
 rect(33,66,334,134,'#00172976')
 for(let i=0;i<=24;i++){let x=33+i*334/24;let pts=[];for(let h=0;h<=10;h++){let y=66+h*13.4;pts.push(x+15*impact(x,y)*sin(h*PI/10),y-18*impact(x,y)*sin(h*PI/10))}pen(pts,'#ccf7fa85',.9)}
 for(let i=0;i<=10;i++){let y=66+i*13.4;let pts=[];for(let h=0;h<=24;h++){let x=33+h*334/24;pts.push(x+15*impact(x,y)*sin(i*PI/10),y-18*impact(x,y)*sin(i*PI/10))}pen(pts,'#ccf7fa82',.9)}
 pen([32,202,32,64,368,64,368,202],'#7faabd',8);pen([30,202,30,62,366,62,366,202],'white',4)
 let fall=netMotion.floor
 times(5,i=>{
 let x=334-i*67,y=i%2?146:104,f=v(i)
 let z=F>=0?F-1.58-.025*i:9,bounce=z<0?0:abs(sin(z*10))*19*Math.exp(-z*3.5)
 let px=mix(200,x,f),py=mix(265,mix(y,186,fall)-bounce,f)-sin(f*PI)*53,r=25-f*7
 if(fall<.99){ctx.setLineDash([4,5]);dot(x,y,25,'#001a3845','#ffffff80',1.4);ctx.setLineDash([])}
 hit(i,x,mix(y,186,fall))
 if(!A[i]&&age(i)>.74)return
 if(f>.12&&f<.95&&A[i])for(let b=1;b<=4;b++){let f2=cl(f-.038*b);fade(.11*(1-b*.18),()=>dot(mix(200,x,f2),mix(265,y,f2)-53*sin(f2*PI),r*(1-b*.1),'#e6ffea'))}
 fade(A[i]?1:1-step(age(i),.6,.75),()=>{
 oval(px,207,16,3.4,'#00183265')
 group(px,py,()=>{dot(0,0,r,rad(-7,-9,r*1.7,'#fff','#f3ffff','#859cb4'));times(6,k=>group(0,0,()=>{let a=k===5?0:r*.78,b=r*(a?.22:.34),p=[];times(5,h=>p.push(sin(h*TAU/5)*b,cos(h*TAU/5)*b-a));poly(p,'#11273d');if(a)pen([0,-r*.26,0,-a],'#435065',.8)},k*TAU/5))},f*4+i+fall*1.2)
 })
 if(A[i])sprinkle(x,y,age(i)-.85,'#bbff6d',11,36)
 })
 let cup=netMotion.cup
 if(count(A)<5&&!cup&&t-transition>.9){dot(200,261,24,'#edf8ff');times(5,i=>group(200,261,()=>dot(0,-19,4.3,'#142842'),i*TAU/5));dot(200,261,7,'#102340')}
 if(cup>0)group(200,250,()=>{
 halo(0,-4,69,'#ffc331',.74);let gold=lin(-32,31,'#ffed94','#e5991b','#fff595','#c57b11')
 curve([-20,-17,-44,-22,-26,0,-21,5,-12,3],'#ffd056',5);curve([20,-17,44,-22,26,0,21,5,12,3],'#ffd056',5)
 curve([-22,-24,-21,9,0,10,21,9,22,-24],'#ffed86',1,gold);rect(-24,-26,48,5,'#fff29d',2);rect(-4,8,8,16,gold);rect(-15,20,30,7,gold,2);rect(-19,26,38,7,'#112942',2);gleam(0,-10,8,'#fffceb')
 },0,cup,cup,cup)
 party(F-.95)
}
function space(){
 sky('#070d26','#19193b','#221337','#06142e');halo(87,140,203,'#6440b0',.39);halo(338,76,148,'#0973aa',.38);stars()
 times(170,i=>dot(L+rand(i)*W,T+rand(i+321)*H,.25+rand(i)*.62,'#afdaef99'))
 times(6,i=>{let q=((t+i*2.71)%6)/1.4;if(q>1)return;let x=R-q*(W+122),y=12+i*40+q*121;let tail=stops(ctx.createLinearGradient(x,y,x+84,y-25),['#f5ffff','#8de6ff00']);pen([x,y,x+84,y-25],tail,1.4);dot(x,y,1.4,'#fff')})
 let align=pulse(F,1.55,2.64,5.81,6.95),spin=E.Sinusoidal.InOut(cl((F-2.64)/3.17))*TAU
 fade(align*.72,()=>{
 times(56,h=>{let a=h*TAU/56+t*.23;dot(200+148*cos(a),149+96*sin(a),.92,'#fff6bc')})
 for(let k of [-2,-1,1,2])for(let h=1;h<=16;h++){
 let a=spin-h*.034;fade((1-h/17)*pulse(F,2.7,3.2,5.28,5.8),()=>dot(200+k*74*cos(a),149+k*48*sin(a),2,'#ffe4ae'))}
 })
 const station=i=>i<0?[197+8*sin(t),268]:[[334,282,200,113,57][i]+5*sin(t*.85+i*1.28),[206,63,136,229,72][i]+6*cos(t+i*1.28)]
 fade(1-align,()=>times(5,i=>{
 let [a,b]=station(i-1),[x,y]=station(i),cx=(a+x)/2+[35,56,-19,8,-49][i],cy=(b+y)/2+[0,0,-38,27,0][i]
 let pt=u=>[(1-u)**2*a+2*u*(1-u)*cx+u*u*x,(1-u)**2*b+2*u*(1-u)*cy+u*u*y]
 let q=lanes[i].route,trace=[]
 ctx.setLineDash([3,5]);curve([a,b,cx,cy,x,y],'#ccc7ff9f',1.65);ctx.setLineDash([])
 if(q>0){times(21,h=>trace.push(...pt(q*h/20)));pen(trace,'#ffe19d',1.8)}
 let u=A[i]&&age(i)<1.15?q:(t*.43+i*.18)%1,[xx,yy]=pt(u)
 halo(xx,yy,10,'#ffe88e',.68);gleam(xx,yy,3.8)
 let [mx,my]=pt(.52),[nx,ny]=pt(.55)
 group(mx,my,()=>pen([-4,-3,0,0,-4,3],'#fff2cf',1.8),Math.atan2(ny-my,nx-mx))
 }))
 let list=[]
 times(5,i=>{
 let s=i*1.28,radial=2-i,orb=radial*74,depth=sin(spin)*radial
 let x=mix([334,282,200,113,57][i]+5*sin(t*.85+s),200+cos(spin)*orb,align),y=mix([206,63,136,229,72][i]+6*cos(t+s),149+sin(spin)*orb*.65,align)
 list.push([depth,i,x,y])})
 list.sort((a,b)=>a[0]-b[0]).forEach(([z,i,x,y])=>{
 let r=[30,33,28,30,24][i]*(1-align*.3+z*.1),p=v(i,.74,.5),col=['#ff824e','#c8a3ff','#2ccee1','#f69c91','#a3e375'][i],dark=['#882e24','#5a38a0','#0c6394','#943454','#14696a'][i]
 hit(i,x,y,40)
 if(p<1)fade(1-p,()=>{dot(x,y,r,'#1c2048','#aab1e080',1.4);ctx.fillStyle='#e0daff';ctx.textAlign='center';ctx.font='600 18px Plex';ctx.fillText(num(i+1),x,y+6)})
 if(p>.001)group(x,y,()=>{
 halo(0,0,r*1.6,col,.5)
 const ring=front=>{for(let [k,w,c] of [[1.14,1.5,'#fffacd'],[1.36,4,'#f3b567'],[1.53,1.7,'#ffeab5'],[1.68,1,'#fff9cc']]){ctx.beginPath();ctx.ellipse(0,0,r*k,r*.29*k,0,front?0:PI,front?PI:TAU);ink(null,c,w)}}
 if(i%2)ring(false)
 dot(0,0,r,col)
 ctx.save();ctx.clip();
 times(5,h=>{let x=sin(t*.44+h*2.3+i)*r,y=cos(h*6.92+i)*r*.62;oval(x,y,3+rand(h)*4,1.6,'#fffee632')});times(16,h=>{let y=(h-8)*r/7;curve([-r-4,y,0,y+9*sin(h*12)*.4+5,r+4,y-2],h%2?dark+'55':'#fffffb36',1+rand(h)*4)})
 oval(sin(t*.53+i)*r*.93,5,7,3,dark+'aa')
 dot(0,0,r,rad(-.42*r,-.52*r,r*1.58,'#ffffff97','#ffffff00','#110b3995','#060918'))
 ctx.restore();dot(0,0,r,null,col+'da',1.15);if(i%2)ring(true)
 },i%2?i===1?-.36:.39:.19,p,p,p)
 let dt=age(i);if(dt<1.45){times(39,h=>{let q=cl((dt-rand(h)*.21)/1.17),d=A[i]?100*(1-q):r*.42+95*q,b=h*2.4+(A[i]?q*7:q*.78)
 fade(sin(q*PI)**.45,()=>group(x+cos(b)*d,y+sin(b)*d*(A[i]?.6:1),()=>poly([-3,1,0,-2,2,0,-1,3],h%2?col:'#fff9dd'),b))});halo(x,y,70,col,pulse(dt,.1,.41,.66,1.2))}
 })
 group(197+sin(t)*8,270+sin(t*1.8)*4,()=>{poly([-13,13,-22,18,-18,-2,0,-12,18,-2,22,18,13,13],'#ef5c37');curve([-12,14,-18,-12,0,-32,18,-12,12,14],null,0,'#d6efff');dot(0,-6,7,'#215483','#678088',2);poly([-6,15,0,35+sin(28*t)*4,6,15],'#ffb84e')},-.89)
}
function ocean(){
 sky('#063957','#087c99','#05456a','#051f42','#020f26')
 times(10,i=>{let x=L+(i+.5)*W/10+sin(t*.45+i)*16;poly([x,T,x+23,T,x-60,213,x-187,206],lin(T,208,'#80f8ff23','#5bfffe00'))})
 times(140,i=>dot(L+rand(i)*W+sin(t+i)*3,T+(rand(i+73)*H+H-(t*7)%H)%H,rand(i)*1.2,'#87edf150'))
 let sx=L-87+(t*27+W*.78)%(W+192)
 group(sx,53+sin(t)*8,()=>{
 let q=sin(4*t)*7+wind(3,t*.33)*4
 poly([-41,0,-74,-24+q,-65,1,-71,19+q,-42,5],'#073454')
 curve([-52,1,14,-24,66,2,29,29,-52,1],null,1,'#073454');poly([-24,-5,-14,-34,11,-9],'#073454');poly([-4,6,18,6,-8,27],'#093759');dot(43,-1,1.5,'#6eafbb')
 })
 times(14,i=>{let x=R+40-((t*31+rand(i)*111+W*.21)%(W+150)),y=70+rand(i+8)*37+sin(t*2+i)*4;oval(x,y,8,3.7,'#0e506c');poly([x+6,y,x+13,y-4,x+13,y+4],'#115475')})
 for(let i=0;i<18;i++){
 let x=L+rand(i)*W,y=119+rand(i+8)*78
 let points=[];times(7,k=>points.push(x+6*k,y+3*wind(x*.012+k*.25,t*.36)))
 pen(points,'#99f8ff20',.9)
 }
 ridge(186,40,'#053351',2);ridge(206,19,'#0c596b')
 base(223,'#0a4d61','#032033','#041427')
 times(90,i=>oval(L+rand(i)*W,224+rand(i+85)*142,rand(i+29)*8+1,rand(i)*2+1,i%2?'#10627277':'#082f48aa'))
 let xs=[348,274,200,126,52],ys=[218,263,208,259,215],target=xs[latest],ty=ys[latest],f=pulse(t-transition,0,.68,1.62,3.16)
 let x=mix(168+sin(t*.61)*34,subDrive.x,subDrive.strength),y=116+sin(t*1.29)*5+wind(7,t*.24)*4-21*pulse(F,1.3,2,3,4)
 let lamp=x+21,ly=y+25,tx=mix(214+sin(t*.72)*132,subDrive.cx,subDrive.strength),dy=mix(251,subDrive.cy,subDrive.strength)-ly
 let angle=Math.atan2(dy,tx-lamp),dist=Math.hypot(dy,tx-lamp)
 group(lamp,ly,()=>{
 times(10,i=>{let spread=.15+i*.025
 let l=stops(ctx.createLinearGradient(0,0,dist*1.45,0),['#ffffe233','#fff9b914','#b5fcff00'])
 poly([0,-4,dist*1.46,-dist*spread,dist*1.46,dist*spread,0,4],l)})
 rect(-9,-8,17,16,'#192d41',4);oval(8,0,3,7,'#fffcda');halo(9,0,18,'#fffed9')
 },angle)
 group(tx,ly+dy,()=>halo(0,0,58,'#fcf8a2',.36),0,1,.55)
 group(x,y,()=>{
 let gold=lin(-31,30,'#fff7ab','#ffb625','#cc550d','#632c21')
 rect(-14,-43,7,23,'#62788a',2);rect(-16,-46,24,8,gold,3);rect(3,-47,7,10,'#102c43',2)
 rect(-68,-7,31,14,'#293d50',4)
 oval(-69,0,4,4+16*abs(sin(t*17)),'#acced6')
 poly([-49,-8,-62,-29,-39,-22,-19,5,-58,23],gold)
 rect(-52,-28,112,56,gold,28,'#743211',1.4)
 rect(-46,6,87,6,'#923518',3);rect(-46,6,87,1,'#ffc846')
 pen([-34,28,-37,34,30,34,36,26],'#142637',4);rect(-46,33,89,4,'#557082',2)
 times(2,h=>{let z=h*20-32;dot(z,-4,8,'#132633','#ffdd86',2);dot(z-2,-6,3,'#4b9ca6')})
 dot(30,-3,26,lin(-30,24,'#f8f2ce','#79644b','#303c46'));dot(30,-3,21,rad(39,-13,31,'#7effff','#196489','#061f40'),'#081f37',2)
 times(12,i=>dot(30+23.5*cos(i*PI/6),-3+23.5*sin(i*PI/6),1,'#eee6be'))
 curve([18,-13,25,-22,38,-17],'#dcffffb0',3)
 times(5,i=>rect(-22+i*4,15,2,6,'#582811',1))
 },.025*sin(t*2))
 function bubble(x,y,r){dot(x,y,r,'#baffff18','#d8ffff95',.7);dot(x-r*.3,y-r*.4,r*.24,'#fff')}
 times(13,i=>{let k=(i+t*4)%13;fade(sin(k/13*PI),()=>bubble(x-72-k*6,y-3-k*k*.64+sin(t*3+i)*4,1+rand(i)*2))})
 let win=pulse(F,1.35,2.18,3.75,4.95)
 if(win>0)fade(win,()=>{
 times(5,i=>curve([xs[i],ys[i]-15,xs[i],104,200,51],'#84fff695',2))
 halo(200,49,119,'#57fff3');times(16,i=>group(200,49,()=>poly([-1,0,0,-81,2,0],'#fff9bc60'),i*TAU/16+t*.49))
 gem(200,48,3.8*win,'#16e5e1');sprinkle(200,49,F-2,'#fff09d',43,114)
 })
 function gem(cx,cy,r,col){group(cx,cy,()=>{poly([-10,-2,-6,-7,6,-7,10,-2,0,9],col,'#e2ffed',.65);poly([-10,-2,-4,-2,0,9],'#062c7880');poly([0,9,5,-2,-4,-2],'#edffff8c');poly([-4,-2,0,-7,5,-2],'#ffffffce');pen([-10,-2,10,-2],'#fff',.6);gleam(-5,-6,2+sin(t*4))},0,r)}
 times(5,i=>{
 let q=v(i,.78,.62),dt=age(i),cx=xs[i],cy=ys[i]
 hit(i,cx,cy,35)
 group(cx,cy,()=>{
 oval(0,20,36,6,'#00122680')
 let metal=[['#ffe89e','#b77818'],['#e6f8ff','#668baa'],['#fff4a6','#e0982f'],['#fdd1a4','#b65e3b'],['#fff8dd','#b89a67']][i]
 let brass=lin(-26,21,metal[0],metal[1],metal[0],metal[1]),wood=lin(-22,21,...[['#b8743a','#67291e','#8a4322'],['#4584aa','#163052','#235573'],['#419f8c','#082d32','#116152'],['#c26950','#5f1b22','#a03138'],['#9468bf','#321e44','#653e85']][i])
 let w=[26,22,30,24,27][i],round=[6,2,11,4,9][i],h=[18,21,18,16,22][i]
 halo(0,-8,49,['#ffc238','#53cfff','#63ffd8','#ff8266','#deb6ff'][i],q*.62)
 rect(-w,-3,2*w,24,wood,round*.5,'#221c2a',1.5)
 let theta=q*PI*.64,lip=-3-(h+5)*sin(theta),side=4*q
 poly([-w,-3,-w,lip,w,lip,w,-3],'#4e281b',metal[1],1)
 group(0,lip,()=>{
 rect(-w,-h,w*2,h+1,wood,round,'#251925',1.5)
 rect(-w,-3,2*w,4,brass,1)
 times(2,k=>rect((k?1:-1)*(w-7)-2,-h,4,h,brass,1))
 if(i===0)times(3,k=>pen([-15,-6-4*k,15,-6-4*k],'#38171488'))
 if(i===1)pen([-13,-17,0,-6,13,-17],metal[0],2)
 if(i===2)poly([-15,-6,-15,-19,-7,-12,0,-23,7,-12,15,-19,15,-6],brass)
 if(i===3)times(3,k=>dot(k*9-9,-9,2,metal[0]))
 if(i===4)gleam(0,-12,8,metal[0])
 },0,1,max(.05,cos(theta)))
 fade(q,()=>{poly([-w+2,-2,-w+2+side,lip+1,w-2-side,lip+1,w-2,-2],'#241432',metal[0],1.7);rect(-w,lip-1,2*w,3,brass,1)})
 group(0,-q*12,()=>{
 times(i===0?27:10,k=>{let z=rand(k+i)*1.5*w-.75*w,j=rand(k+4)*7;oval(z,j,4,2.6,'#ad5808');oval(z,j-1,4,2,'#ffcd32','#fff6a3',.7)})
 if(i===0){times(4,k=>oval(-6,-k*3,8,3,'#ffba1e','#ffe871',1));dot(8,-5,7,'#fa9a16','#ffea8d',2);gleam(8,-5,3)}
 if(i===1){times(5,k=>{let z=(k-2)*6;dot(z,-4+abs(z)*.42,k===2?9:4.8,rad(z-2,-6+abs(z)*.42,10,'white','#b1e9fc','#587bad'))})}
 if(i===2){gem(0,-6,1.55,'#08e2ad');gem(17,0,.68,'#178cdf');gem(-17,0,.68,'#178cdf')}
 if(i===3){times(3,k=>group((k-1)*10,1,()=>{poly([-6,0,-6,-14,0,-22,6,-13,6,0],'#ff414c','#ffb99c');poly([0,0,0,-22,6,-13,6,0],'#ff949d')},(k-1)*.34,k===1?1:.74))}
 if(i===4){times(5,k=>group(0,-5,()=>poly([-4,0,0,-17,5,0],'#ffdd55','#fff2ac',1),k*TAU/5));dot(0,-5,6,'#ab59fa','#fff4ea',1);gleam(-1,-6,4)}
 gleam(10,-12,3+2*sin(4*t+i))
 },0,1,q,q)
 rect(-w,-3,w*2,4,brass,1);rect(-w,16,w*2,4,brass,1)
 times(2,k=>rect((k?1:-1)*(w-7)-2,-2,4,20,brass,1));rect(-6,-4,12,11,brass,2);dot(0,1,2,'#271f2c')
 fade((1-q)*(.43-.25*(i===latest?f:0)),()=>rect(-w-1,-h-3,w*2+2,24+h,'#001939',round))
 })

 if(A[i]&&dt<2.6)fade(pulse(dt,.72,1.25,1.4,2.1),()=>{let a=step(dt,.7,2.2);oval(cx,cy+13,24+24*a,4+8*a,null,'#82ffe7a8',1.1)})
 if(A[i]&&dt<2.6)times(16,h=>{let b=cl((dt-.7-rand(h)*.55)/1.33);fade(sin(b*PI),()=>bubble(cx+sin(h*13)*17+sin(b*7)*7,cy-15-b*115,1+rand(h+2)*4))})
 if(A[i])sprinkle(cx,cy-13,dt-.81,'#fff8c5',15,40)
 if(win)times(8,h=>{let q=(t*.64+rand(h)*2)%1;fade(win*sin(q*PI),()=>bubble(cx+18*sin(h*47+q),cy-q*190,3+rand(h)*4))})
 })
 times(Math.ceil(W/14),i=>{let x=L+i*14;curve([x,359,x-15,328,x+sin(i+t)*12,291+rand(i)*48],i%2?'#07616a':'#0c4557',6)})
}
function kites(){
 sky('#58bce8','#a5e8ff','#fff8d2','#ffc675')
 let lift=step(F,1.23,2.37),returning=step(F,2.53,3.9),offset=lift*(1-returning),cam=255*pulse(F,1.37,2.29,2.39,2.93)-89*pulse(F,2.58,2.97,3.04,4.09)
 clouds(210*offset)
 group(0,cam,()=>{
 ridge(223,31,'#89bba7');ridge(241,18,'#659982',2)
 times(Math.ceil(W/18)+1,i=>{let x=L+i*18,y=249+sin(x/58)*9,r=6+rand(i)*12;rect(x,y-21,2,27,'#645f47');oval(x,y-r-8,r*.69,r*1.31,i%2?'#467b62':'#568967')})
 let ground=lin(242,378,'#a4bf5e','#739d46','#397249','#205642')
 curve([L-3,248,115,277,205,258,320,238,R+5,254,R+6,B+150,R+5,B+200,L-5,B+200,L-4,B+200],null,0,ground)
 ctx.beginPath();ctx.moveTo(277,252);ctx.bezierCurveTo(341,281,91,295,63,B+150);ctx.lineTo(-170,B+150);ctx.bezierCurveTo(2,284,313,276,266,252);ink(lin(250,450,'#d8bb75','#af8656'))
 times(420,i=>{let x=L+rand(i)*W,y=266+rand(i+287)*157,h=1+(y-263)*.069*rand(i+24);if(x<200&&x>104&&y>308)return
 let sway=h*(.35*sin(3*t+x*.04)+.34*wind(x*.013,t*.8));curve([x,y,x+1,y-h*.6,x+2+sway,y-h],['#bbcf768f','#1e5e4499','#e2d27182'][i%3],.9)
 if(i%21===0)dot(x+2+sway,y-h,h*.32,'#fff6bc')})
 })
 let handY=229+cam+11*(1-pulse(t-transition,0,.2,.5,.93))
 times(5,i=>{
 let x=[342,274,197,111,47][i],y=[67,166,46,155,77][i],p=v(i,1.04),f=age(i),col=['#f45436','#ffac19','#097f9a','#7846ca','#ff624c'][i]
 let flight=step(F,1.18+i*.07,2.22+i*.07),visible=1-step(flight,.6,.94)+step(F,3.01,3.67)
 let gust=wind(i*.41,t*.47)
 let cx=mix(215,x+11*sin(i+t*1.34)+gust*7,p)+sin(PI*p)*34,cy=mix(handY,y+cos(i+t)*6+wind(i+2,t*.38)*5,p)-flight*(1-step(F,2.58,3.06))*520+cam
 hit(i,x,y,39)
 if(p<1)fade(1-p,()=>{ctx.setLineDash([5,5]);poly([x,y-35,x+31,y-6,x,y+38,x-31,y-6,x,y-35],'#ffffff36','#42798e',1.6);ctx.setLineDash([])})
 if(p<=0)return
 fade(visible,()=>{let free=pulse(F,1.1,1.42,3.31,3.96);fade(1-free,()=>curve([215,handY,196+sin(t)*12,(cy+handY)*.5+15,cx,cy],'#21425680',.9))
 group(cx,cy,()=>{
 let tailY=35;let tailX=h=>10*sin(h*.11-t*5+i)+h*.23*gust;let cord=[0,tailY];times(18,k=>cord.push(tailX((k+1)*3.3),tailY+(k+1)*3.3));pen(cord,col,1.6)
 times(3,h=>group(tailX(17+h*16),52+h*16,()=>poly([-6,-4,6,4,6,-4,-6,4],col),.4*sin(t*5-h)))
 poly([0,-37,32,-6,0,37,-32,-6],col,'#fffdf2',2);poly([0,-36,-31,-6,0,-6,0,36,31,-6,0,-6],'#fff4d6')
 pen([-31,-6,31,-6],'#ffffffc0',1)
 },sin(t*1.27+i)*.21+.1+gust*.12,p,p*(1+offset*.7))})
 if(flight>0&&flight<1)fade(sin(flight*PI),()=>times(4,h=>pen([cx+h*8-14,cy+15,cx+h*8-14,cy+104+h*11],'#fff9cc',1.7)))
 })
 group(198,281+cam,()=>{
 oval(0,6,24,4,'#15484180');pen([-5,-15,-8,3,-13,3],'#123056',7);pen([5,-15,9,3,14,3],'#123056',7)
 pen([-8,-30,-16,-26,-21,-38],'#b1643d',5);pen([8,-30,17,-36,17,handY-281-cam],'#bd6e43',5)
 poly([-10,-35,9,-35,13,-12,-12,-12],'#ed7625');rect(-11,-23,23,4,'#ffbf36')
 dot(0,-43,11,'#a85633');rect(-11,-51,21,14,'#4d2c28',6);rect(-12,-57,24,12,'#1167a1',7);rect(-11,-49,28,4,'#154376',2)
 })
}
function summit(){
 let sun=F>0?step(F,.95,2.75):1-step(t-undo,0,.84)
 sky('#1c1a47','#704174','#ff9a65','#332754');stars(1-sun)
 fade(sun,()=>{sky('#103f83','#53b8fc','#fff0a9','#699fb4');clouds(-15)})
 let cy=106-74*sun;halo(178,cy,72,'#ffbf62');dot(178,cy,28,'#ffdd8a')
 times(Math.ceil(W/22)+1,i=>{let x=L+i*22,y=140+Math.floor(rand(i)*17)*4;rect(x,y,23,245,'#383561');times(6,b=>rect(x+5+b%2*9,y+6+Math.floor(b/2)*9,4,4,'#fda260'))})
 base(261,'#322452','#131b3b')
 times(5,i=>{
 let x=356-i*78,y=254-i*37,p=v(i,.5,.51)
 rect(x-39,y,79,B-y+3,'#332751')
 times(12,h=>rect(x-34+Math.floor(rand(h+i)*16)*4,y+17+h*8,7,5,'#483563'))
 rect(x-39,y,79,5,'#9de4c7');rect(x-39,y+5,79,7,'#387e85');times(5,h=>rect(x-39+h*16,y+12,8,3+rand(i+h)*9,'#27536a'))
 hit(i,x+10,y-39,36);rect(x-2,y-67,4,67,'#e6d5bc');rect(x-4,y-69,8,7,'#ffd249')
 if(p<1){ctx.setLineDash([3,3]);rect(x+3,y-61,29,20,null,0,'#fff8dfaa',1);ctx.setLineDash([])}
 let fy=y-20-41*p-3*pulse(age(i),.73,.92,.96,1.18)
 if(p>0){times(8,h=>{let dy=Math.round(sin(t*4+i-h*.73+wind(i,t*.5)*1.3)*h*(.48+sun*.3));rect(x+2+h*4,fy+dy,4.2,20*p,h%3?'#49e8ab':'#26c297')})
 fade(p,()=>pen([x+9,fy+9,x+13,fy+13,x+24,fy+5],'#164c45',3))}
 if(A[i])sprinkle(x+12,fy,age(i)-.95,'#ffe063',11,32)
 })
 let f=cl((t-transition)/.9),level=runner.level
 let run=4*f*(1-f),jump=sin(step(F,1,2)*PI),x=335-level*78,y=254-level*37-35*run-21*jump+3*pulse(f,.82,.9,.92,1)
 if(f>.79&&t-transition<1.4)times(9,k=>{let r=cl((t-transition-.76)/.59);fade(1-r,()=>rect(x+(rand(k)-.5)*r*54,254-level*37-11*sin(r*PI)*rand(k+8),3,3,'#d3f0e4'))})
 group(Math.round(x),Math.round(y),()=>{
 const sprite=['   bbbb   ','  bbbbbbb ','  bshhhbb ','  hhshhhb ','  hhhhhh  ','  cccccc  ','  ccyycbb ','  ccccybb ','  ccccybb ','  bbbbbb  '],colors={h:'#e69c64',s:'#162734',b:'#222446',y:'#ffb952',c:'#1aa8a4'}
 sprite.forEach((s,h)=>[...s].forEach((q,m)=>{if(colors[q])rect(-18+m*4,-48+h*4,4.1,4.1,colors[q])}))
 times(2,h=>{let d=h?1:-1,r=Math.round(d*sin(f*18)*run)*4;rect(d*6-3+r,-9,7,7,'#104473');rect(d*6-7+r,-4,11,4,'#201737');rect(d*13-3,-23+r-jump*10,7,9,'#148687');rect(d*13-3,-15+r-jump*10,7,5,'#ffd19c')})
 })
 party(F-1.2)
}
ideas[7][0]='عصافير الغصن';ideas[7][1]='أيقظ رفاقك';ideas[7][2]='مع كل صلاة يستيقظ عصفور';ideas[7][3]='صحَت العصافير الخمسة'
function friends(){
 sky('#83c9df','#cce9df','#fff1bb','#8ab675','#285841')
 halo(306,13,139,'#fffbb6',.97)
 ridge(197,27,'#8ebc8d');ridge(243,33,'#669d73',1);ridge(280,24,'#346c53',3)
 times(35,i=>{let x=L+rand(i)*W,y=129+rand(i+77)*200;fade(.27,()=>dot(x,y,14+rand(i+8)*46,i%2?'#99bb70':'#538760'))})
 function leaf(x,y,a,l,col){
 group(x,y,()=>{curve([0,0,l*.45,-l*.47,l,0,l*.5,l*.35,0,0],null,0,col);pen([0,0,l*.76,0],'#dae9926b',.85)},a+.075*sin(t*2+x))
 }
 const twig=(x,y,d)=>{
 pen([x,y,x+15*d,y-27,x+38*d,y-39],'#594431',3)
 times(5,k=>leaf(x+d*(9+k*6),y-20-k*5,(d===1?0:PI)+(k%2?.36:-1.21)*d,22+rand(k)*15,['#287452','#519c48','#86b947'][k%3]))
 }
 for(let i=0;i<18;i++){
 let x=i%2?R-rand(i)*36:L+rand(i)*36
 leaf(x,T+rand(i+3)*max(40,-T+80),i%2?2.39:.61,33+rand(i)*51,i%3?'#53985866':'#377b4966')
 }
 let sway=sin(t*.96)*1.8+wind(2,t*.4)*1.45
 let wood=(p,width)=>{curve(p,'#402c24',width);curve(p.map((n,i)=>i%2?n-width*.14:n),'#805336',width*.68);curve(p.map((n,i)=>i%2?n-width*.32:n),'#b37f4e',width*.15)}
 wood([472,426,377,360,386,219,408,96,405,-6,424,-105,493,-410],34)
 wood([393,175,308,84+sway,67,128+sway],14)
 wood([L-121,410,-110,353,-31,301,85,232-sway,208,261-sway,300,278-sway,393,228],19)
 twig(77,126,-1);twig(353,139,1);twig(34,274,1);twig(360,245,1)
 times(42,i=>{let x=L+rand(i)*W,y=T+rand(i+112)*H;fade(.26+.24*sin(t+i),()=>dot(x+4*sin(i+t),y+8*cos(t+i),rand(i+2)*2.8,'#ffffce'))})
 const pos=[[324,253],[198,258],[77,256],[268,119],[136,118]],plumes=[['#167eac','#6fcddf','#174264'],['#cd6022','#ffb54c','#873a20'],['#1a957f','#7bcf87','#175359'],['#5267a5','#a9baff','#342e64'],['#ce822c','#ffe678','#7f5239']]
 const helper=[-1,0,1,0,3][latest],chirp=A[latest]?pulse(t-transition,0,.24,.5,.83):0,partyTime=pulse(F,1.22,1.65,3.48,4.44)
 times(5,i=>{
 let [x,y]=pos[i],p=v(i,.54,.19),dt=age(i),dir=i===0||i===3?-1:1
 let wake=A[i]?pulse(dt,.26,.74,1,1.5):0,call=helper===i?chirp:0
 let [co,mid,dark]=plumes[i],wave=.5+.5*sin(t*13+i),jump=partyTime*abs(sin(t*3.2+i*.43))*30
 y+=(i>=3?sway:-sway)
 hit(i,x,y-42,44)
 oval(x,y-4,22,4,'#301e1e5c')
 group(x,y-jump,()=>{
 let breath=1.15*sin(t*2.4+i)+.4*wind(i,t*.67),h=-31+breath+6*(1-p)-2*call
 for(let a of [-1,1]){pen([a*7,h+14,a*8,-6,a*8+5,-4],'#65371b',2.8);pen([a*8,-7,a*8-3,-4],'#e89848',2)}
 group(-12,h+8,()=>{times(3,k=>{group(0,0,()=>{oval(-19,0,22,5,k%2?co:dark);pen([-36,0,-27,0],'#fde3b8',2)},-.3+k*.2)})},-.46+.1*sin(t*3+i)+wake*.51)
 let flap=cl(wake*.87+partyTime*(.41+wave*.56)+call*.21)
 group(9,h-6,()=>{for(let k=0;k<4;k++)group(0,0,()=>oval(12,0,19,5,k%2?co:dark),-.095*k)},.81-flap*1.69,.63+.37*cl(flap),1)
 oval(0,h,26,24,rad(7,h-13,39,mid,co,dark))
 oval(9,h+6,17,17,lin(h-10,h+22,'#fff7dc','#f2d597'))
 times(4,k=>curve([5+k*3,h+5,7+k*3,h+9,9+k*3,h+6],'#ba7a3855',1))
 let extension=cl(flap*.89+.11*partyTime*sin(t*13+i-.6)),bend=sin(t*2+i)*.025
 group(-3,h-7,()=>{
 // Folded primaries follow the back toward the tail. Rotate around the shoulder.
 const edge=lin(-8,19,mid,co,dark)
 ctx.beginPath();ctx.moveTo(5,1);ctx.bezierCurveTo(-3,-14,-22,-6,-26,7);ctx.quadraticCurveTo(-28,13,-34,17);ctx.bezierCurveTo(-17,24,8,17,5,1);ink(edge,dark,1.1)
 for(let k=0;k<4;k++){
 const u=extension*(6-k),a=-31+k*3-u,b=17+k*.37+extension*(8-k*4)
 ctx.beginPath();ctx.moveTo(-12+k*3,1+k*2);ctx.quadraticCurveTo(a+7,b-7,a,b);ctx.quadraticCurveTo(a+10,b+3,-6+k*2,10+k);ink(k%2?co:dark,dark,.8)
 curve([a+3,b-.4,a+6,b-1,a+9,b-3],'#fff1c8bd',1.25)
 }
 ctx.beginPath();ctx.moveTo(5,0);ctx.bezierCurveTo(1,-10,-17,-9,-23,5);ctx.bezierCurveTo(-20,8,-17,10,-14,8);ctx.bezierCurveTo(-9,15,6,12,5,0);ink(lin(-7,11,mid,co))
 curve([-19,4,-12,10,-5,6],'#fff4cecb',2)
 },bend+extension*1.36+.11*p)

 group(8+2*call,h-12-12*p-4*call,()=>{
 if(i===1||i===3)poly([-12,-11,-16,-29,-1,-21,2,-27,7,-15],dark)
 dot(0,0,20,rad(8,-11,32,mid,co,dark));oval(5,6,14,11,'#ffefcc')
 poly([15,2,31,5-5*call,16,7],'#ef961a');poly([16,6,28,6+5*call,15,10],'#b4601a')
 let open=p*(1-pulse((t+i*.67)%4.31,3.86,3.95,4,4.09))
 if(open<.13)curve([0,0,6,5,12,0],'#122638',2.4)
 else{oval(6,-1,6.1,7*open,'#fdf7e8');oval(7,-1,4.5,5.3*open,'#112137');dot(8,-3,1.65*open,'white')}
 if(!p)fade(.65,()=>{ctx.fillStyle='#17475a';ctx.font='600 14px Plex';ctx.fillText('z',-16,-24+3*sin(t*1.7+i))})
 },.44*(1-p)-.22*call+.045*sin(t*2+i)+p*.1*wind(i,t*.7)-wake*.14)
 },0,dir,1)
 if(A[i])sprinkle(x,y-58,dt-.5,'#fffbd0',10,36)
 if(call){let [xx,yy]=pos[latest],q=step(t-transition,.12,.66);fade(call,()=>gleam(mix(x,xx,q),mix(y,yy,q)-64-22*sin(q*PI),7,'#fff8af'))}
 })
 if(partyTime)times(32,i=>{let p=((t*.42+rand(i))%1);fade(partyTime*sin(PI*p),()=>gleam(L+W*rand(i+8)+12*sin(t+i),286-260*p,3+rand(i)*4,'#fff0a6'))})
}

function race(){
 const M=ctx.getTransform(),xx=x=>Math.round(M.a*x+M.e),yy=y=>Math.round(M.d*y+M.f)
 ctx.save();ctx.resetTransform()
 function block(x,y,w,h,c){ctx.fillStyle=c;ctx.fillRect(xx(x),yy(y),xx(x+w)-xx(x),yy(y+h)-yy(y))}
 function tile(x,y,pattern,palette,u=4){
 pattern.forEach((l,h)=>{for(let k=0;k<l.length;k++){let c=palette[l[k]];if(c)block(x+k*u,y+h*u,u,u,c)}})
 }
 let cols=['#101636','#1d2047','#322558','#4e306a','#753a73','#a84874','#ea6167','#ff955e']
 block(L,T,W,H,cols[0])
 cols.slice(1).forEach((c,i)=>{let y=142-(6-i)*37;block(L,y,W,190-y,c);for(let x=L;x<R;x+=12){block(x,y-4,4,4,c);block(x+6,y,4,4,cols[i])}})
 times(55,i=>{let x=L+rand(i)*W,y=T+rand(i+88)*(80-T);block(x,y,2,2,'#f7dda6')})
 ;[44,60,76,92,108,108,108,108,108].forEach((w,i)=>block(288-w/2,99+i*8,w,i<3?8:5,i<5?'#ffe399':'#ffb556'))
 for(let k=0;k<2;k++)times(Math.ceil(W/20)+2,i=>{
 let x=Math.floor(L/20)*20+i*20+6*k,y=122+4*Math.floor(rand(i+k*60)*10)+k*19
 block(x,y,20,190-y,k?'#272944':'#563963');block(x+4,y-8,12,8,k?'#272944':'#563963')
 for(let b=0;b<5;b++)if(y+b*8<180)block(x+4,y+4+b*8,8,3,k?'#fa8a66':'#b27595')
 })
 block(L,182,W,B-182,'#252840');block(L,198,W,92,'#3d4059')
 let travel=step(F,.69,1.59)*540+step(F,1.65,3.04)*540
 let rev=pulse(t-transition,0,.15,.4,.88),speed=pulse(F,.66,1.23,2.45,3)
 for(let x=Math.floor(L/72)*72-144+Math.round(travel%72);x<R;x+=72){
 for(let y of [182,286]){block(x,y,36,12,'#f54b40');block(x+36,y,36,12,'#f8ebda');block(x,y+9,36,3,'#ab304a');block(x+36,y+9,36,3,'#c2adc0')}
 block(x,229,40,3,'#d2c4d0');block(x+12,247,26,2,'#484b63')
 }
 for(let k=0;k<4;k++)for(let h=0;h<11;h++)block(44+travel%800+k*8,196+h*8,8,8,(h+k)%2?'#eee6db':'#201f3c')
 for(let x of [28,360]){block(x,85,12,100,'#131326');block(x,85,4,100,'#525575')}
 block(12,16,376,84,'#101124');block(12,16,376,4,'#797294');block(12,96,376,4,'#0b1022')
 times(5,i=>{
 let x=340-i*70,q=v(i,.31),d=age(i)
 hit(i,x,58,34)
 block(x-30,26,60,64,'#383752');block(x-27,29,54,58,'#080f21')
 for(let k=0;k<10;k++)for(let m=0;m<10;m++){
 let lit=(9-m+k*.21)<12*q
 block(x-24+k*5,34+m*5,4,4,lit?m<3?'#a4ffd1':m<8?'#4dfbbe':'#1ed59b':'#292f49')
 }
 if(q>.9)tile(x-16,45,['      XX','     XXX','    XXX ','X  XXX  ','XXXXX   ',' XXX    '],{X:'#093134'},4)
 if(d<.52)for(let j of [-1,1]){let z=28+Math.floor(d*12)*2;block(x+j*z-2,54,4,8,'#fff8bc');block(x-4,58+j*z,8,4,'#fdffd6')}
 })
 let distance=W/2+200,dx=F<1.59?-distance*E.Quadratic.In(cl((F-.73)/.86)):distance*(1-E.Cubic.Out(cl((F-1.65)/1.34)))-5*pulse(F,2.58,2.75,2.79,3.09)
 let origin=200+dx+rev*6,shake=rev*1.75*sin(t*47)+2*pulse(F,2.57,2.7,2.72,2.9)
 let skid=pulse(F,.53,.75,1.36,1.95)
 if(skid>0)times(2,k=>block(origin+74,265+k*7,(200-origin)+52,3,'#151222'))
 let fire=pulse(t-transition,.06,.17,.26,.51)
 if(fire&&A[latest]){block(origin+131,231,fire*(21+6*sin(t*32)),7,'#fd6037');block(origin+131,233,fire*14,3,'#ffe7a0')}
 
 const body=(x,y,w,h,c)=>block(x+origin,y+shake,w,h,c)
 block(origin-161,274,318,6,'#1b1931')
 body(107,176,12,65,'#111429');body(84,172,68,16,'#ff473b');body(84,172,68,4,'#ff9675');body(96,188,56,5,'#8a1740')
 const silhouettes=[ [48,72],[44,76],[40,80],[32,84],[-38,88],[-44,92],[-52,96],[-64,104],[-80,112],[-104,116],[-128,124],[-148,136],[-156,136],[-160,136],[-160,136],[-160,136],[-160,136],[-160,136] ]
 silhouettes.forEach(([a,b],i)=>body(a,192+i*4,b-a,4,i<2?'#ff8860':i<12?'#f53532':i<15?'#c41036':'#860d31'))
 body(-164,256,296,8,'#141429');body(-164,248,44,12,'#ff4530');body(-160,248,40,4,'#ffba50')
 body(-36,196,68,16,'#141328');body(-32,188,8,12,'#131626');body(-28,184,32,6,'#131626');body(0,188,8,12,'#131626')
 body(-24,188,20,16,'#ffe162');body(-28,192,28,8,'#f6aa20');body(-28,192,20,4,'#191e33')
 times(9,i=>body(-78+i*12,248-4*i,46,4,'#ffad1f'))
 times(5,i=>body(-34+i*6,232-4*i,20,4,'#fff3cb'))
 body(44,204,24,4,'#ffb96e');body(52,208,22,4,'#ffb96e');body(-64,254,124,3,'#6f1731')
 function wheel(x,y,u,rear){
 let px=origin+x-7*u,py=y-7*u
 for(let i=0;i<14;i++)for(let j=0;j<14;j++){
 let k=max(abs(2*i-13),abs(2*j-13)),colour=k===13?'#090b1c':k===11?'#1c1e32':k===9?'#eeac48':k===7?'#0b0d21':k===5?'#414767':k===3?'#191c34':'#ffe28a'
 block(px+i*u,py+j*u,u,u,colour)
 }
 let pos=Math.floor((travel*.19+step(t-transition,0,.91)*(rear?53:21))%20)
 for(let j=0;j<4;j++){let k=(pos+j*5)%20,side=Math.floor(k/5),h=k%5
 block(px+[4+h,9,9-h,4][side]*u,py+[4,4+h,9,9-h][side]*u,u,u,'#e6edf7')}
 }
 wheel(-98,247,4,false);wheel(96,243.5,4.5,true)
 let dt=t-transition
 if(dt<1.48&&A[latest])times(28,i=>{let p=cl((dt-rand(i)*.35)/1.12),w=4+4*Math.floor(4*p);if(p>0&&p<1)block(318+p*94+rand(i)*21,265-p*(16+rand(i+10)*40),w,w,p<.55?'#b4b9c998':'#9ca6c14a')})
 if(speed)times(29,i=>block(L+(rand(i)*W+t*425)%W,200+rand(i+33)*80,42*speed,2,'#ffdfb485'))
 if(!A[latest]&&dt<.55)block(327,217,12,6,'#ff5b41')
 ctx.restore()
}

function sail(){
 let F=t-cruise
 sky('#62bee9','#d4f3ef','#ffe6af','#ffaf68');clouds(-16);halo(318,66,81,'#ffbd49');dot(318,66,30,'#ffcf64')
 ridge(183,31,'#6cabb0');ridge(205,16,'#408291',3)
 let D=W/2+212,q=F<3?E.Quadratic.In(cl((F-1)/2)):E.Quadratic.Out(cl((F-3.12)/2.85)),out=F<3?q:1-q
 let x=200+(F<3?-1:1)*D*out,z=1-out*.35,spd=sin(q*PI)
 function wave(a,l){return 211+l*17+sin(a*.043+t*1.83+l)*4+cos(a*.078+t*2.61-l)*1.9+2.75*wind(a*.009+t*.32,l*.51)}
 function sea(i,col){
 let p=[L-5,B+4];for(let s=L-5;s<=R+12;s+=5){let u=(s-x)/z,trail=spd*cl((u-50)/110)*Math.exp(-abs(u-144)/160);p.push(s,wave(s,i)+sin(u*.116+t*5)*trail*6)}
 poly([...p,R+12,B+4],col)
 }
 sea(-1,'#379fb0');sea(0,'#1d879f');sea(1,'#166986')
 let y=(wave(x,2)*2+wave(x+36,2)+wave(x-36,2))/4-out*7,roll=(wave(x+46,2)-wave(x-46,2))*.0055-spd*.023
 group(x,y,()=>{
 pen([-104,-29,-104,-137,0,-211,104,-136,104,-29],'#875331',2);pen([0,-20,0,-218],'#63351f',5)
 curve([0,-217,26,-213,40,-214+sin(t*4)*4,23,-201,0,-205],null,1,'#ed5930')
 pen([-156,-40,0,-194,162,-40],'#8b6745',1)
 const pieces=[[108,-121,56,79],[6,-180,93,138],[-6,-180,-91,61],[-6,-110,-91,68],[-109,-121,-56,79]]
 pieces.forEach(([bx,by,bw,bh],i)=>{
 let p=v(i,1.02),col=['#ffb038','#ee543b','#16a49e','#29669f','#ed8238'][i],tri=i!==3
 hit(i,x+(bx+bw*.37)*z,y+(by+bh*.63)*z,min(44,abs(bw)*.58)*z)
 let dir=Math.sign(bw),wind=(6+sin(t*2.56+i)*2.5+window.fieldNoise(i*.25,t*.55)*3.5+spd*6)*dir
 function point(h,k){let width=(tri?.09+.91*h:1)*bw;return [bx+width*k+sin(h*PI)*wind*k+sin(k*PI)*sin(h*PI)*wind*1.16,by+bh*h+sin(k*PI)*sin(t*2+i+h*2)*3+5*k*h]}
 let outline=[];times(17,h=>outline.push(...point(h/16,1)));outline.push(...point(1,0),...point(0,0),...point(0,1))
 ctx.setLineDash([4,4]);poly(outline,'#fff9e269','#957558',1.1);ctx.setLineDash([])
 if(p>.001){
 times(21,h=>{let a=h/21*p,b=(h+1)/21*p;poly([...point(a,0),...point(a,1),...point(b,1),...point(b,0)],col,col,.75)})
 let fold=(1-p)*.4+.6;let rollPts=[];times(17,h=>rollPts.push(...point(p,h/16)));pen(rollPts,'#88432675',7*(1-p)+1);pen(rollPts,'#fff5c5',5*(1-p)+.7)
 times(12,h=>{let linePts=[];times(18,l=>linePts.push(...point(l/17*p,h/12)));pen(linePts,h%3?'#fff7cf33':'#4d201c20',1.8*fold)})
 let edge=[];times(13,h=>edge.push(...point(p,h/12)));pen(edge,'#fff0b9',3)
 fade(p,()=>{let [xx,yy]=point(.67*p,.39);gleam(xx,yy,8,'#fff7d7')})
 }
 })
 poly([-172,-42,171,-42,125,11,-119,11],lin(-42,12,'#a05c38','#622b22','#281a28'))
 pen([-170,-42,171,-42],'#ffda8d',5);pen([-154,-26,152,-26],'#db8f48',3)
 times(10,i=>dot(-124+i*27,-15,5,'#122a38','#f4bd66',2))
 },roll,z)
 sea(2,'#126a87')
 if(spd>.01)times(4,k=>{let points=[]
 for(let i=0;i<32;i++){let s=i/32,xx=x+z*(93+245*s),yy=wave(xx,2)+s*(13+k*8)+3*sin(s*11+t*4+k);points.push(xx,yy)}
 fade(spd*(.8-.13*k),()=>pen(points,'#baf5ff',1.2))})
 curve([x-136*z,y+3,x-116*z,y+9,x-92*z,y+3],'#bbf6ff90',2)
 times(60,i=>{let h=(rand(i)+t*.43)%1,u=x+z*(106+h*177),w=spd*h*34
 fade(.38+spd*.55,()=>oval(u,wave(u,2)+rand(i+8)*(w+7),2+rand(i+9)*7,1.1,'#d7ffff'))
 if(spd)fade(spd,()=>dot(x-z*(118+h*36),y+z*6-sin(PI*h)*rand(i+48)*24*spd,rand(i)*2.2,'#e6ffff'))})
 sea(3,lin(252,B,'#0c5276','#042a47'))
 times(45,i=>{let h=L+rand(i)*W+sin(t+i)*10;oval(h,wave(h,3)+6+rand(i+67)*75,rand(i)*12+3,1.1,'#a8f7ff50')})
 if(A[latest]&&age(latest)>=0)sprinkle(x,y-87,age(latest)-.59,'#fff1a7',13,47)
}

const worlds=[()=>sunrise(false),stadium,space,ocean,kites,summit,()=>sunrise(true),friends,race,sail]
function paint(){advance();hits=[];F=t-finish;worlds[day]()}
function tick(now){if(!dlg.open&&!document.hidden){t+=min(.08,max(0,(now-last)/1000));paint()}last=now;requestAnimationFrame(tick)}
window.addEventListener('resize',layout);go(0);document.fonts.ready.then(layout);requestAnimationFrame(tick)



document.querySelector('#galleryNav').onclick=()=>{
 dlg.innerHTML='<h2>معرض الهويات<button aria-label="إغلاق">×</button></h2><a class="option" href="?look=10&view=crystal">شلال البلور · التصميم السابق</a><a class="option" href="?look=1">تصفّح بقية الهويات</a><p>معاينة تجريبية لعوالم صلاتي. تبقى الصلوات في هذه الصفحة فقط.</p>'
 dlg.onclick=e=>{if(e.target===dlg||e.target.closest('button'))dlg.close()}
 dlg.showModal()
}

/*

<!--Copyright © 2017 IBM Corp. with Reserved Font Name "Plex"

This Font Software is licensed under the SIL Open Font License, Version 1.1.

This license is copied below, and is also available with a FAQ at: http://scripts.sil.org/OFL


—————————————————————————————-
SIL OPEN FONT LICENSE Version 1.1 - 26 February 2007
—————————————————————————————-

PREAMBLE
The goals of the Open Font License (OFL) are to stimulate worldwide
development of collaborative font projects, to support the font creation
efforts of academic and linguistic communities, and to provide a free and
open framework in which fonts may be shared and improved in partnership
with others.

The OFL allows the licensed fonts to be used, studied, modified and
redistributed freely as long as they are not sold by themselves. The
fonts, including any derivative works, can be bundled, embedded, 
redistributed and/or sold with any software provided that any reserved
names are not used by derivative works. The fonts and derivatives,
however, cannot be released under any other type of license. The
requirement for fonts to remain under this license does not apply
to any document created using the fonts or their derivatives.

DEFINITIONS
"Font Software" refers to the set of files released by the Copyright
Holder(s) under this license and clearly marked as such. This may
include source files, build scripts and documentation.

"Reserved Font Name" refers to any names specified as such after the
copyright statement(s).

"Original Version" refers to the collection of Font Software components as
distributed by the Copyright Holder(s).

"Modified Version" refers to any derivative made by adding to, deleting,
or substituting — in part or in whole — any of the components of the
Original Version, by changing formats or by porting the Font Software to a
new environment.

"Author" refers to any designer, engineer, programmer, technical
writer or other person who contributed to the Font Software.

PERMISSION & CONDITIONS
Permission is hereby granted, free of charge, to any person obtaining
a copy of the Font Software, to use, study, copy, merge, embed, modify,
redistribute, and sell modified and unmodified copies of the Font
Software, subject to the following conditions:

1) Neither the Font Software nor any of its individual components,
in Original or Modified Versions, may be sold by itself.

2) Original or Modified Versions of the Font Software may be bundled,
redistributed and/or sold with any software, provided that each copy
contains the above copyright notice and this license. These can be
included either as stand-alone text files, human-readable headers or
in the appropriate machine-readable metadata fields within text or
binary files as long as those fields can be easily viewed by the user.

3) No Modified Version of the Font Software may use the Reserved Font
Name(s) unless explicit written permission is granted by the corresponding
Copyright Holder. This restriction only applies to the primary font name as
presented to the users.

4) The name(s) of the Copyright Holder(s) or the Author(s) of the Font
Software shall not be used to promote, endorse or advertise any
Modified Version, except to acknowledge the contribution(s) of the
Copyright Holder(s) and the Author(s) or with their explicit written
permission.

5) The Font Software, modified or unmodified, in part or in whole,
must be distributed entirely under this license, and must not be
distributed under any other license. The requirement for fonts to
remain under this license does not apply to any document created
using the Font Software.

TERMINATION
This license becomes null and void if any of the above conditions are
not met.

DISCLAIMER
THE FONT SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND,
EXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO ANY WARRANTIES OF
MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT
OF COPYRIGHT, PATENT, TRADEMARK, OR OTHER RIGHT. IN NO EVENT SHALL THE
COPYRIGHT HOLDER BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER LIABILITY,
INCLUDING ANY GENERAL, SPECIAL, INDIRECT, INCIDENTAL, OR CONSEQUENTIAL
DAMAGES, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING
FROM, OUT OF THE USE OR INABILITY TO USE THE FONT SOFTWARE OR FROM
OTHER DEALINGS IN THE FONT SOFTWARE.

The MIT License

Copyright (c) 2010-2012 Tween.js authors.

Easing equations Copyright (c) 2001 Robert Penner http://robertpenner.com/easing/

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in
all copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN
THE SOFTWARE.

MIT License

Copyright (c) 2018 Jonas Wagner

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
-->*/