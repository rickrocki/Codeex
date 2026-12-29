.class public abstract Lqt2;
.super Landroid/view/ViewGroup;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Llv1;
.implements Lkv1;


# static fields
.field private static final ALPHA_ANIMATION_DURATION:I = 0x12c

.field private static final ANIMATE_TO_START_DURATION:I = 0xc8

.field private static final ANIMATE_TO_TRIGGER_DURATION:I = 0xc8

.field static final CIRCLE_DIAMETER:I = 0x28

.field static final CIRCLE_DIAMETER_LARGE:I = 0x38

.field private static final DECELERATE_INTERPOLATION_FACTOR:F = 2.0f

.field public static final DEFAULT:I = 0x1

.field private static final DEFAULT_CIRCLE_TARGET:I = 0x40

.field public static final DEFAULT_SLINGSHOT_DISTANCE:I = -0x1

.field private static final DRAG_RATE:F = 0.5f

.field private static final INVALID_POINTER:I = -0x1

.field public static final LARGE:I = 0x0

.field private static final LAYOUT_ATTRS:[I

.field private static final LOG_TAG:Ljava/lang/String; = "qt2"

.field private static final MAX_ALPHA:I = 0xff

.field private static final MAX_PROGRESS_ANGLE:F = 0.8f

.field private static final SCALE_DOWN_DURATION:I = 0x96

.field private static final STARTING_PROGRESS_ALPHA:I = 0x4c


# instance fields
.field private mActivePointerId:I

.field private mAlphaMaxAnimation:Landroid/view/animation/Animation;

.field private mAlphaStartAnimation:Landroid/view/animation/Animation;

.field private final mAnimateToCorrectPosition:Landroid/view/animation/Animation;

.field private final mAnimateToStartPosition:Landroid/view/animation/Animation;

.field private mChildScrollUpCallback:Lnt2;

.field private mCircleDiameter:I

.field mCircleView:La10;

.field private mCircleViewIndex:I

.field mCurrentTargetOffsetTop:I

.field mCustomSlingshotDistance:I

.field private final mDecelerateInterpolator:Landroid/view/animation/DecelerateInterpolator;

.field private mEnableLegacyRequestDisallowInterceptTouch:Z

.field protected mFrom:I

.field private mInitialDownY:F

.field private mInitialMotionY:F

.field private mIsBeingDragged:Z

.field mListener:Lot2;

.field private mMediumAnimationDuration:I

.field private mNestedScrollInProgress:Z

.field private final mNestedScrollingChildHelper:Ljv1;

.field private final mNestedScrollingParentHelper:Lmv1;

.field private final mNestedScrollingV2ConsumedCompat:[I

.field mNotify:Z

.field protected mOriginalOffsetTop:I

.field private final mParentOffsetInWindow:[I

.field private final mParentScrollConsumed:[I

.field mProgress:Le10;

.field private mRefreshListener:Landroid/view/animation/Animation$AnimationListener;

.field mRefreshing:Z

.field private mReturningToStart:Z

.field mScale:Z

.field private mScaleAnimation:Landroid/view/animation/Animation;

.field private mScaleDownAnimation:Landroid/view/animation/Animation;

.field private mScaleDownToStartAnimation:Landroid/view/animation/Animation;

.field mSpinnerOffsetEnd:I

.field mStartingScale:F

.field private mTarget:Landroid/view/View;

.field private mTotalDragDistance:F

.field private mTotalUnconsumed:F

.field private mTouchSlop:I

.field mUsingCustomStart:Z


# direct methods
.method static constructor <clinit>()V
    .locals 1

    .line 1
    const v0, 0x101000e

    .line 2
    .line 3
    .line 4
    filled-new-array {v0}, [I

    .line 5
    .line 6
    .line 7
    move-result-object v0

    .line 8
    sput-object v0, Lqt2;->LAYOUT_ATTRS:[I

    .line 9
    .line 10
    return-void
.end method

.method public constructor <init>(Lcom/facebook/react/bridge/ReactContext;)V
    .locals 8

    .line 1
    const/4 v0, 0x0

    .line 2
    invoke-direct {p0, p1, v0}, Landroid/view/ViewGroup;-><init>(Landroid/content/Context;Landroid/util/AttributeSet;)V

    .line 3
    .line 4
    .line 5
    const/4 v1, 0x0

    .line 6
    iput-boolean v1, p0, Lqt2;->mRefreshing:Z

    .line 7
    .line 8
    const/high16 v2, -0x40800000    # -1.0f

    .line 9
    .line 10
    iput v2, p0, Lqt2;->mTotalDragDistance:F

    .line 11
    .line 12
    const/4 v2, 0x2

    .line 13
    new-array v3, v2, [I

    .line 14
    .line 15
    iput-object v3, p0, Lqt2;->mParentScrollConsumed:[I

    .line 16
    .line 17
    new-array v3, v2, [I

    .line 18
    .line 19
    iput-object v3, p0, Lqt2;->mParentOffsetInWindow:[I

    .line 20
    .line 21
    new-array v2, v2, [I

    .line 22
    .line 23
    iput-object v2, p0, Lqt2;->mNestedScrollingV2ConsumedCompat:[I

    .line 24
    .line 25
    const/4 v2, -0x1

    .line 26
    iput v2, p0, Lqt2;->mActivePointerId:I

    .line 27
    .line 28
    iput v2, p0, Lqt2;->mCircleViewIndex:I

    .line 29
    .line 30
    new-instance v2, Ljt2;

    .line 31
    .line 32
    move-object v3, p0

    .line 33
    check-cast v3, Lcom/facebook/react/views/swiperefresh/ReactSwipeRefreshLayout;

    .line 34
    .line 35
    invoke-direct {v2, v3, v1}, Ljt2;-><init>(Lqt2;B)V

    .line 36
    .line 37
    .line 38
    iput-object v2, p0, Lqt2;->mRefreshListener:Landroid/view/animation/Animation$AnimationListener;

    .line 39
    .line 40
    new-instance v2, Llt2;

    .line 41
    .line 42
    invoke-direct {v2, v3, v1}, Llt2;-><init>(Lcom/facebook/react/views/swiperefresh/ReactSwipeRefreshLayout;B)V

    .line 43
    .line 44
    .line 45
    iput-object v2, p0, Lqt2;->mAnimateToCorrectPosition:Landroid/view/animation/Animation;

    .line 46
    .line 47
    new-instance v2, Llt2;

    .line 48
    .line 49
    const/4 v4, 0x1

    .line 50
    invoke-direct {v2, v3, v4}, Llt2;-><init>(Lcom/facebook/react/views/swiperefresh/ReactSwipeRefreshLayout;B)V

    .line 51
    .line 52
    .line 53
    iput-object v2, p0, Lqt2;->mAnimateToStartPosition:Landroid/view/animation/Animation;

    .line 54
    .line 55
    invoke-static {p1}, Landroid/view/ViewConfiguration;->get(Landroid/content/Context;)Landroid/view/ViewConfiguration;

    .line 56
    .line 57
    .line 58
    move-result-object v2

    .line 59
    invoke-virtual {v2}, Landroid/view/ViewConfiguration;->getScaledTouchSlop()I

    .line 60
    .line 61
    .line 62
    move-result v2

    .line 63
    iput v2, p0, Lqt2;->mTouchSlop:I

    .line 64
    .line 65
    invoke-virtual {p0}, Landroid/view/View;->getResources()Landroid/content/res/Resources;

    .line 66
    .line 67
    .line 68
    move-result-object v2

    .line 69
    const v3, 0x10e0001

    .line 70
    .line 71
    .line 72
    invoke-virtual {v2, v3}, Landroid/content/res/Resources;->getInteger(I)I

    .line 73
    .line 74
    .line 75
    move-result v2

    .line 76
    iput v2, p0, Lqt2;->mMediumAnimationDuration:I

    .line 77
    .line 78
    invoke-virtual {p0, v1}, Landroid/view/View;->setWillNotDraw(Z)V

    .line 79
    .line 80
    .line 81
    new-instance v2, Landroid/view/animation/DecelerateInterpolator;

    .line 82
    .line 83
    const/high16 v3, 0x40000000    # 2.0f

    .line 84
    .line 85
    invoke-direct {v2, v3}, Landroid/view/animation/DecelerateInterpolator;-><init>(F)V

    .line 86
    .line 87
    .line 88
    iput-object v2, p0, Lqt2;->mDecelerateInterpolator:Landroid/view/animation/DecelerateInterpolator;

    .line 89
    .line 90
    invoke-virtual {p0}, Landroid/view/View;->getResources()Landroid/content/res/Resources;

    .line 91
    .line 92
    .line 93
    move-result-object v2

    .line 94
    invoke-virtual {v2}, Landroid/content/res/Resources;->getDisplayMetrics()Landroid/util/DisplayMetrics;

    .line 95
    .line 96
    .line 97
    move-result-object v2

    .line 98
    const/high16 v3, 0x42200000    # 40.0f

    .line 99
    .line 100
    iget v5, v2, Landroid/util/DisplayMetrics;->density:F

    .line 101
    .line 102
    mul-float/2addr v5, v3

    .line 103
    float-to-int v3, v5

    .line 104
    iput v3, p0, Lqt2;->mCircleDiameter:I

    .line 105
    .line 106
    new-instance v3, La10;

    .line 107
    .line 108
    invoke-virtual {p0}, Landroid/view/View;->getContext()Landroid/content/Context;

    .line 109
    .line 110
    .line 111
    move-result-object v5

    .line 112
    invoke-direct {v3, v5}, Landroid/widget/ImageView;-><init>(Landroid/content/Context;)V

    .line 113
    .line 114
    .line 115
    invoke-virtual {v3}, Landroid/view/View;->getContext()Landroid/content/Context;

    .line 116
    .line 117
    .line 118
    move-result-object v5

    .line 119
    invoke-virtual {v5}, Landroid/content/Context;->getResources()Landroid/content/res/Resources;

    .line 120
    .line 121
    .line 122
    move-result-object v5

    .line 123
    invoke-virtual {v5}, Landroid/content/res/Resources;->getDisplayMetrics()Landroid/util/DisplayMetrics;

    .line 124
    .line 125
    .line 126
    move-result-object v5

    .line 127
    iget v5, v5, Landroid/util/DisplayMetrics;->density:F

    .line 128
    .line 129
    invoke-virtual {v3}, Landroid/view/View;->getContext()Landroid/content/Context;

    .line 130
    .line 131
    .line 132
    move-result-object v6

    .line 133
    sget-object v7, Lj82;->a:[I

    .line 134
    .line 135
    invoke-virtual {v6, v7}, Landroid/content/Context;->obtainStyledAttributes([I)Landroid/content/res/TypedArray;

    .line 136
    .line 137
    .line 138
    move-result-object v6

    .line 139
    const v7, -0x50506

    .line 140
    .line 141
    .line 142
    invoke-virtual {v6, v1, v7}, Landroid/content/res/TypedArray;->getColor(II)I

    .line 143
    .line 144
    .line 145
    move-result v7

    .line 146
    iput v7, v3, La10;->a0:I

    .line 147
    .line 148
    invoke-virtual {v6}, Landroid/content/res/TypedArray;->recycle()V

    .line 149
    .line 150
    .line 151
    new-instance v6, Landroid/graphics/drawable/ShapeDrawable;

    .line 152
    .line 153
    new-instance v7, Landroid/graphics/drawable/shapes/OvalShape;

    .line 154
    .line 155
    invoke-direct {v7}, Landroid/graphics/drawable/shapes/OvalShape;-><init>()V

    .line 156
    .line 157
    .line 158
    invoke-direct {v6, v7}, Landroid/graphics/drawable/ShapeDrawable;-><init>(Landroid/graphics/drawable/shapes/Shape;)V

    .line 159
    .line 160
    .line 161
    const/high16 v7, 0x40800000    # 4.0f

    .line 162
    .line 163
    mul-float/2addr v5, v7

    .line 164
    sget-object v7, Lu63;->a:Ljava/util/WeakHashMap;

    .line 165
    .line 166
    invoke-virtual {v3, v5}, Landroid/view/View;->setElevation(F)V

    .line 167
    .line 168
    .line 169
    invoke-virtual {v6}, Landroid/graphics/drawable/ShapeDrawable;->getPaint()Landroid/graphics/Paint;

    .line 170
    .line 171
    .line 172
    move-result-object v5

    .line 173
    iget v7, v3, La10;->a0:I

    .line 174
    .line 175
    invoke-virtual {v5, v7}, Landroid/graphics/Paint;->setColor(I)V

    .line 176
    .line 177
    .line 178
    invoke-virtual {v3, v6}, Landroid/view/View;->setBackground(Landroid/graphics/drawable/Drawable;)V

    .line 179
    .line 180
    .line 181
    iput-object v3, p0, Lqt2;->mCircleView:La10;

    .line 182
    .line 183
    new-instance v3, Le10;

    .line 184
    .line 185
    invoke-virtual {p0}, Landroid/view/View;->getContext()Landroid/content/Context;

    .line 186
    .line 187
    .line 188
    move-result-object v5

    .line 189
    invoke-direct {v3, v5}, Le10;-><init>(Landroid/content/Context;)V

    .line 190
    .line 191
    .line 192
    iput-object v3, p0, Lqt2;->mProgress:Le10;

    .line 193
    .line 194
    invoke-virtual {v3, v4}, Le10;->c(I)V

    .line 195
    .line 196
    .line 197
    iget-object v3, p0, Lqt2;->mCircleView:La10;

    .line 198
    .line 199
    iget-object v5, p0, Lqt2;->mProgress:Le10;

    .line 200
    .line 201
    invoke-virtual {v3, v5}, Landroid/widget/ImageView;->setImageDrawable(Landroid/graphics/drawable/Drawable;)V

    .line 202
    .line 203
    .line 204
    iget-object v3, p0, Lqt2;->mCircleView:La10;

    .line 205
    .line 206
    const/16 v5, 0x8

    .line 207
    .line 208
    invoke-virtual {v3, v5}, Landroid/view/View;->setVisibility(I)V

    .line 209
    .line 210
    .line 211
    iget-object v3, p0, Lqt2;->mCircleView:La10;

    .line 212
    .line 213
    invoke-virtual {p0, v3}, Landroid/view/ViewGroup;->addView(Landroid/view/View;)V

    .line 214
    .line 215
    .line 216
    invoke-virtual {p0, v4}, Landroid/view/ViewGroup;->setChildrenDrawingOrderEnabled(Z)V

    .line 217
    .line 218
    .line 219
    const/high16 v3, 0x42800000    # 64.0f

    .line 220
    .line 221
    iget v2, v2, Landroid/util/DisplayMetrics;->density:F

    .line 222
    .line 223
    mul-float/2addr v2, v3

    .line 224
    float-to-int v2, v2

    .line 225
    iput v2, p0, Lqt2;->mSpinnerOffsetEnd:I

    .line 226
    .line 227
    int-to-float v2, v2

    .line 228
    iput v2, p0, Lqt2;->mTotalDragDistance:F

    .line 229
    .line 230
    new-instance v2, Lmv1;

    .line 231
    .line 232
    invoke-direct {v2}, Ljava/lang/Object;-><init>()V

    .line 233
    .line 234
    .line 235
    iput-object v2, p0, Lqt2;->mNestedScrollingParentHelper:Lmv1;

    .line 236
    .line 237
    new-instance v2, Ljv1;

    .line 238
    .line 239
    invoke-direct {v2, p0}, Ljv1;-><init>(Landroid/view/ViewGroup;)V

    .line 240
    .line 241
    .line 242
    iput-object v2, p0, Lqt2;->mNestedScrollingChildHelper:Ljv1;

    .line 243
    .line 244
    invoke-virtual {p0, v4}, Lqt2;->setNestedScrollingEnabled(Z)V

    .line 245
    .line 246
    .line 247
    iget v2, p0, Lqt2;->mCircleDiameter:I

    .line 248
    .line 249
    neg-int v2, v2

    .line 250
    iput v2, p0, Lqt2;->mCurrentTargetOffsetTop:I

    .line 251
    .line 252
    iput v2, p0, Lqt2;->mOriginalOffsetTop:I

    .line 253
    .line 254
    const/high16 v2, 0x3f800000    # 1.0f

    .line 255
    .line 256
    invoke-virtual {p0, v2}, Lqt2;->moveToStart(F)V

    .line 257
    .line 258
    .line 259
    sget-object v2, Lqt2;->LAYOUT_ATTRS:[I

    .line 260
    .line 261
    invoke-virtual {p1, v0, v2}, Landroid/content/Context;->obtainStyledAttributes(Landroid/util/AttributeSet;[I)Landroid/content/res/TypedArray;

    .line 262
    .line 263
    .line 264
    move-result-object p1

    .line 265
    invoke-virtual {p1, v1, v4}, Landroid/content/res/TypedArray;->getBoolean(IZ)Z

    .line 266
    .line 267
    .line 268
    move-result v0

    .line 269
    invoke-virtual {p0, v0}, Lqt2;->setEnabled(Z)V

    .line 270
    .line 271
    .line 272
    invoke-virtual {p1}, Landroid/content/res/TypedArray;->recycle()V

    .line 273
    .line 274
    .line 275
    return-void
.end method

.method private setColorViewAlpha(I)V
    .locals 1

    .line 1
    iget-object v0, p0, Lqt2;->mCircleView:La10;

    .line 2
    .line 3
    invoke-virtual {v0}, Landroid/view/View;->getBackground()Landroid/graphics/drawable/Drawable;

    .line 4
    .line 5
    .line 6
    move-result-object v0

    .line 7
    invoke-virtual {v0, p1}, Landroid/graphics/drawable/Drawable;->setAlpha(I)V

    .line 8
    .line 9
    .line 10
    iget-object p0, p0, Lqt2;->mProgress:Le10;

    .line 11
    .line 12
    invoke-virtual {p0, p1}, Le10;->setAlpha(I)V

    .line 13
    .line 14
    .line 15
    return-void
.end method


# virtual methods
.method public final a()V
    .locals 3

    .line 1
    iget-object v0, p0, Lqt2;->mTarget:Landroid/view/View;

    .line 2
    .line 3
    if-nez v0, :cond_1

    .line 4
    .line 5
    const/4 v0, 0x0

    .line 6
    :goto_0
    invoke-virtual {p0}, Landroid/view/ViewGroup;->getChildCount()I

    .line 7
    .line 8
    .line 9
    move-result v1

    .line 10
    if-ge v0, v1, :cond_1

    .line 11
    .line 12
    invoke-virtual {p0, v0}, Landroid/view/ViewGroup;->getChildAt(I)Landroid/view/View;

    .line 13
    .line 14
    .line 15
    move-result-object v1

    .line 16
    iget-object v2, p0, Lqt2;->mCircleView:La10;

    .line 17
    .line 18
    invoke-virtual {v1, v2}, Ljava/lang/Object;->equals(Ljava/lang/Object;)Z

    .line 19
    .line 20
    .line 21
    move-result v2

    .line 22
    if-nez v2, :cond_0

    .line 23
    .line 24
    iput-object v1, p0, Lqt2;->mTarget:Landroid/view/View;

    .line 25
    .line 26
    return-void

    .line 27
    :cond_0
    add-int/lit8 v0, v0, 0x1

    .line 28
    .line 29
    goto :goto_0

    .line 30
    :cond_1
    return-void
.end method

.method public final b(F)V
    .locals 5

    .line 1
    iget v0, p0, Lqt2;->mTotalDragDistance:F

    .line 2
    .line 3
    cmpl-float p1, p1, v0

    .line 4
    .line 5
    const/4 v0, 0x1

    .line 6
    if-lez p1, :cond_0

    .line 7
    .line 8
    invoke-virtual {p0, v0, v0}, Lqt2;->d(ZZ)V

    .line 9
    .line 10
    .line 11
    return-void

    .line 12
    :cond_0
    const/4 p1, 0x0

    .line 13
    iput-boolean p1, p0, Lqt2;->mRefreshing:Z

    .line 14
    .line 15
    iget-object v1, p0, Lqt2;->mProgress:Le10;

    .line 16
    .line 17
    iget-object v2, v1, Le10;->W:Ld10;

    .line 18
    .line 19
    const/4 v3, 0x0

    .line 20
    iput v3, v2, Ld10;->e:F

    .line 21
    .line 22
    iput v3, v2, Ld10;->f:F

    .line 23
    .line 24
    invoke-virtual {v1}, Landroid/graphics/drawable/Drawable;->invalidateSelf()V

    .line 25
    .line 26
    .line 27
    iget-boolean v1, p0, Lqt2;->mScale:Z

    .line 28
    .line 29
    if-nez v1, :cond_1

    .line 30
    .line 31
    new-instance v2, Ljt2;

    .line 32
    .line 33
    invoke-direct {v2, p0, v0}, Ljt2;-><init>(Lqt2;B)V

    .line 34
    .line 35
    .line 36
    goto :goto_0

    .line 37
    :cond_1
    const/4 v2, 0x0

    .line 38
    :goto_0
    iget v0, p0, Lqt2;->mCurrentTargetOffsetTop:I

    .line 39
    .line 40
    if-eqz v1, :cond_3

    .line 41
    .line 42
    iput v0, p0, Lqt2;->mFrom:I

    .line 43
    .line 44
    iget-object v0, p0, Lqt2;->mCircleView:La10;

    .line 45
    .line 46
    invoke-virtual {v0}, Landroid/view/View;->getScaleX()F

    .line 47
    .line 48
    .line 49
    move-result v0

    .line 50
    iput v0, p0, Lqt2;->mStartingScale:F

    .line 51
    .line 52
    new-instance v0, Lmt2;

    .line 53
    .line 54
    invoke-direct {v0, p0, p1}, Lmt2;-><init>(Lqt2;B)V

    .line 55
    .line 56
    .line 57
    iput-object v0, p0, Lqt2;->mScaleDownToStartAnimation:Landroid/view/animation/Animation;

    .line 58
    .line 59
    const-wide/16 v3, 0x96

    .line 60
    .line 61
    invoke-virtual {v0, v3, v4}, Landroid/view/animation/Animation;->setDuration(J)V

    .line 62
    .line 63
    .line 64
    if-eqz v2, :cond_2

    .line 65
    .line 66
    iget-object v0, p0, Lqt2;->mCircleView:La10;

    .line 67
    .line 68
    iput-object v2, v0, La10;->W:Landroid/view/animation/Animation$AnimationListener;

    .line 69
    .line 70
    :cond_2
    iget-object v0, p0, Lqt2;->mCircleView:La10;

    .line 71
    .line 72
    invoke-virtual {v0}, Landroid/view/View;->clearAnimation()V

    .line 73
    .line 74
    .line 75
    iget-object v0, p0, Lqt2;->mCircleView:La10;

    .line 76
    .line 77
    iget-object v1, p0, Lqt2;->mScaleDownToStartAnimation:Landroid/view/animation/Animation;

    .line 78
    .line 79
    invoke-virtual {v0, v1}, Landroid/view/View;->startAnimation(Landroid/view/animation/Animation;)V

    .line 80
    .line 81
    .line 82
    goto :goto_1

    .line 83
    :cond_3
    iput v0, p0, Lqt2;->mFrom:I

    .line 84
    .line 85
    iget-object v0, p0, Lqt2;->mAnimateToStartPosition:Landroid/view/animation/Animation;

    .line 86
    .line 87
    invoke-virtual {v0}, Landroid/view/animation/Animation;->reset()V

    .line 88
    .line 89
    .line 90
    iget-object v0, p0, Lqt2;->mAnimateToStartPosition:Landroid/view/animation/Animation;

    .line 91
    .line 92
    const-wide/16 v3, 0xc8

    .line 93
    .line 94
    invoke-virtual {v0, v3, v4}, Landroid/view/animation/Animation;->setDuration(J)V

    .line 95
    .line 96
    .line 97
    iget-object v0, p0, Lqt2;->mAnimateToStartPosition:Landroid/view/animation/Animation;

    .line 98
    .line 99
    iget-object v1, p0, Lqt2;->mDecelerateInterpolator:Landroid/view/animation/DecelerateInterpolator;

    .line 100
    .line 101
    invoke-virtual {v0, v1}, Landroid/view/animation/Animation;->setInterpolator(Landroid/view/animation/Interpolator;)V

    .line 102
    .line 103
    .line 104
    if-eqz v2, :cond_4

    .line 105
    .line 106
    iget-object v0, p0, Lqt2;->mCircleView:La10;

    .line 107
    .line 108
    iput-object v2, v0, La10;->W:Landroid/view/animation/Animation$AnimationListener;

    .line 109
    .line 110
    :cond_4
    iget-object v0, p0, Lqt2;->mCircleView:La10;

    .line 111
    .line 112
    invoke-virtual {v0}, Landroid/view/View;->clearAnimation()V

    .line 113
    .line 114
    .line 115
    iget-object v0, p0, Lqt2;->mCircleView:La10;

    .line 116
    .line 117
    iget-object v1, p0, Lqt2;->mAnimateToStartPosition:Landroid/view/animation/Animation;

    .line 118
    .line 119
    invoke-virtual {v0, v1}, Landroid/view/View;->startAnimation(Landroid/view/animation/Animation;)V

    .line 120
    .line 121
    .line 122
    :goto_1
    iget-object p0, p0, Lqt2;->mProgress:Le10;

    .line 123
    .line 124
    iget-object v0, p0, Le10;->W:Ld10;

    .line 125
    .line 126
    iget-boolean v1, v0, Ld10;->n:Z

    .line 127
    .line 128
    if-eqz v1, :cond_5

    .line 129
    .line 130
    iput-boolean p1, v0, Ld10;->n:Z

    .line 131
    .line 132
    :cond_5
    invoke-virtual {p0}, Landroid/graphics/drawable/Drawable;->invalidateSelf()V

    .line 133
    .line 134
    .line 135
    return-void
.end method

.method public final c(F)V
    .locals 11

    .line 1
    iget-object v0, p0, Lqt2;->mProgress:Le10;

    .line 2
    .line 3
    iget-object v1, v0, Le10;->W:Ld10;

    .line 4
    .line 5
    iget-boolean v2, v1, Ld10;->n:Z

    .line 6
    .line 7
    const/4 v3, 0x1

    .line 8
    if-eq v2, v3, :cond_0

    .line 9
    .line 10
    iput-boolean v3, v1, Ld10;->n:Z

    .line 11
    .line 12
    :cond_0
    invoke-virtual {v0}, Landroid/graphics/drawable/Drawable;->invalidateSelf()V

    .line 13
    .line 14
    .line 15
    iget v0, p0, Lqt2;->mTotalDragDistance:F

    .line 16
    .line 17
    div-float v0, p1, v0

    .line 18
    .line 19
    invoke-static {v0}, Ljava/lang/Math;->abs(F)F

    .line 20
    .line 21
    .line 22
    move-result v0

    .line 23
    const/high16 v1, 0x3f800000    # 1.0f

    .line 24
    .line 25
    invoke-static {v1, v0}, Ljava/lang/Math;->min(FF)F

    .line 26
    .line 27
    .line 28
    move-result v0

    .line 29
    float-to-double v2, v0

    .line 30
    const-wide v4, 0x3fd999999999999aL    # 0.4

    .line 31
    .line 32
    .line 33
    .line 34
    .line 35
    sub-double/2addr v2, v4

    .line 36
    const-wide/16 v4, 0x0

    .line 37
    .line 38
    invoke-static {v2, v3, v4, v5}, Ljava/lang/Math;->max(DD)D

    .line 39
    .line 40
    .line 41
    move-result-wide v2

    .line 42
    double-to-float v2, v2

    .line 43
    const/high16 v3, 0x40a00000    # 5.0f

    .line 44
    .line 45
    mul-float/2addr v2, v3

    .line 46
    const/high16 v3, 0x40400000    # 3.0f

    .line 47
    .line 48
    div-float/2addr v2, v3

    .line 49
    invoke-static {p1}, Ljava/lang/Math;->abs(F)F

    .line 50
    .line 51
    .line 52
    move-result v3

    .line 53
    iget v4, p0, Lqt2;->mTotalDragDistance:F

    .line 54
    .line 55
    sub-float/2addr v3, v4

    .line 56
    iget v4, p0, Lqt2;->mCustomSlingshotDistance:I

    .line 57
    .line 58
    if-lez v4, :cond_1

    .line 59
    .line 60
    int-to-float v4, v4

    .line 61
    goto :goto_0

    .line 62
    :cond_1
    iget-boolean v4, p0, Lqt2;->mUsingCustomStart:Z

    .line 63
    .line 64
    iget v5, p0, Lqt2;->mSpinnerOffsetEnd:I

    .line 65
    .line 66
    if-eqz v4, :cond_2

    .line 67
    .line 68
    iget v4, p0, Lqt2;->mOriginalOffsetTop:I

    .line 69
    .line 70
    sub-int/2addr v5, v4

    .line 71
    :cond_2
    int-to-float v4, v5

    .line 72
    :goto_0
    const/high16 v5, 0x40000000    # 2.0f

    .line 73
    .line 74
    mul-float v6, v4, v5

    .line 75
    .line 76
    invoke-static {v3, v6}, Ljava/lang/Math;->min(FF)F

    .line 77
    .line 78
    .line 79
    move-result v3

    .line 80
    div-float/2addr v3, v4

    .line 81
    const/4 v6, 0x0

    .line 82
    invoke-static {v6, v3}, Ljava/lang/Math;->max(FF)F

    .line 83
    .line 84
    .line 85
    move-result v3

    .line 86
    const/high16 v7, 0x40800000    # 4.0f

    .line 87
    .line 88
    div-float/2addr v3, v7

    .line 89
    float-to-double v7, v3

    .line 90
    const-wide/high16 v9, 0x4000000000000000L    # 2.0

    .line 91
    .line 92
    invoke-static {v7, v8, v9, v10}, Ljava/lang/Math;->pow(DD)D

    .line 93
    .line 94
    .line 95
    move-result-wide v9

    .line 96
    sub-double/2addr v7, v9

    .line 97
    double-to-float v3, v7

    .line 98
    mul-float/2addr v3, v5

    .line 99
    mul-float v7, v4, v3

    .line 100
    .line 101
    mul-float/2addr v7, v5

    .line 102
    iget v8, p0, Lqt2;->mOriginalOffsetTop:I

    .line 103
    .line 104
    mul-float/2addr v4, v0

    .line 105
    add-float/2addr v4, v7

    .line 106
    float-to-int v0, v4

    .line 107
    add-int/2addr v8, v0

    .line 108
    iget-object v0, p0, Lqt2;->mCircleView:La10;

    .line 109
    .line 110
    invoke-virtual {v0}, Landroid/view/View;->getVisibility()I

    .line 111
    .line 112
    .line 113
    move-result v0

    .line 114
    if-eqz v0, :cond_3

    .line 115
    .line 116
    iget-object v0, p0, Lqt2;->mCircleView:La10;

    .line 117
    .line 118
    const/4 v4, 0x0

    .line 119
    invoke-virtual {v0, v4}, Landroid/view/View;->setVisibility(I)V

    .line 120
    .line 121
    .line 122
    :cond_3
    iget-boolean v0, p0, Lqt2;->mScale:Z

    .line 123
    .line 124
    if-nez v0, :cond_4

    .line 125
    .line 126
    iget-object v0, p0, Lqt2;->mCircleView:La10;

    .line 127
    .line 128
    invoke-virtual {v0, v1}, Landroid/view/View;->setScaleX(F)V

    .line 129
    .line 130
    .line 131
    iget-object v0, p0, Lqt2;->mCircleView:La10;

    .line 132
    .line 133
    invoke-virtual {v0, v1}, Landroid/view/View;->setScaleY(F)V

    .line 134
    .line 135
    .line 136
    :cond_4
    iget-boolean v0, p0, Lqt2;->mScale:Z

    .line 137
    .line 138
    if-eqz v0, :cond_5

    .line 139
    .line 140
    iget v0, p0, Lqt2;->mTotalDragDistance:F

    .line 141
    .line 142
    div-float v0, p1, v0

    .line 143
    .line 144
    invoke-static {v1, v0}, Ljava/lang/Math;->min(FF)F

    .line 145
    .line 146
    .line 147
    move-result v0

    .line 148
    invoke-virtual {p0, v0}, Lqt2;->setAnimationProgress(F)V

    .line 149
    .line 150
    .line 151
    :cond_5
    iget v0, p0, Lqt2;->mTotalDragDistance:F

    .line 152
    .line 153
    cmpg-float p1, p1, v0

    .line 154
    .line 155
    iget-object v0, p0, Lqt2;->mProgress:Le10;

    .line 156
    .line 157
    const/4 v4, 0x0

    .line 158
    const-wide/16 v9, 0x12c

    .line 159
    .line 160
    if-gez p1, :cond_7

    .line 161
    .line 162
    iget-object p1, v0, Le10;->W:Ld10;

    .line 163
    .line 164
    iget p1, p1, Ld10;->t:I

    .line 165
    .line 166
    const/16 v0, 0x4c

    .line 167
    .line 168
    if-le p1, v0, :cond_9

    .line 169
    .line 170
    iget-object p1, p0, Lqt2;->mAlphaStartAnimation:Landroid/view/animation/Animation;

    .line 171
    .line 172
    if-eqz p1, :cond_6

    .line 173
    .line 174
    invoke-virtual {p1}, Landroid/view/animation/Animation;->hasStarted()Z

    .line 175
    .line 176
    .line 177
    move-result v7

    .line 178
    if-eqz v7, :cond_6

    .line 179
    .line 180
    invoke-virtual {p1}, Landroid/view/animation/Animation;->hasEnded()Z

    .line 181
    .line 182
    .line 183
    move-result p1

    .line 184
    if-eqz p1, :cond_9

    .line 185
    .line 186
    :cond_6
    iget-object p1, p0, Lqt2;->mProgress:Le10;

    .line 187
    .line 188
    iget-object p1, p1, Le10;->W:Ld10;

    .line 189
    .line 190
    iget p1, p1, Ld10;->t:I

    .line 191
    .line 192
    new-instance v7, Lkt2;

    .line 193
    .line 194
    invoke-direct {v7, p0, p1, v0}, Lkt2;-><init>(Lqt2;II)V

    .line 195
    .line 196
    .line 197
    invoke-virtual {v7, v9, v10}, Landroid/view/animation/Animation;->setDuration(J)V

    .line 198
    .line 199
    .line 200
    iget-object p1, p0, Lqt2;->mCircleView:La10;

    .line 201
    .line 202
    iput-object v4, p1, La10;->W:Landroid/view/animation/Animation$AnimationListener;

    .line 203
    .line 204
    invoke-virtual {p1}, Landroid/view/View;->clearAnimation()V

    .line 205
    .line 206
    .line 207
    iget-object p1, p0, Lqt2;->mCircleView:La10;

    .line 208
    .line 209
    invoke-virtual {p1, v7}, Landroid/view/View;->startAnimation(Landroid/view/animation/Animation;)V

    .line 210
    .line 211
    .line 212
    iput-object v7, p0, Lqt2;->mAlphaStartAnimation:Landroid/view/animation/Animation;

    .line 213
    .line 214
    goto :goto_1

    .line 215
    :cond_7
    iget-object p1, v0, Le10;->W:Ld10;

    .line 216
    .line 217
    iget p1, p1, Ld10;->t:I

    .line 218
    .line 219
    const/16 v0, 0xff

    .line 220
    .line 221
    if-ge p1, v0, :cond_9

    .line 222
    .line 223
    iget-object p1, p0, Lqt2;->mAlphaMaxAnimation:Landroid/view/animation/Animation;

    .line 224
    .line 225
    if-eqz p1, :cond_8

    .line 226
    .line 227
    invoke-virtual {p1}, Landroid/view/animation/Animation;->hasStarted()Z

    .line 228
    .line 229
    .line 230
    move-result v7

    .line 231
    if-eqz v7, :cond_8

    .line 232
    .line 233
    invoke-virtual {p1}, Landroid/view/animation/Animation;->hasEnded()Z

    .line 234
    .line 235
    .line 236
    move-result p1

    .line 237
    if-eqz p1, :cond_9

    .line 238
    .line 239
    :cond_8
    iget-object p1, p0, Lqt2;->mProgress:Le10;

    .line 240
    .line 241
    iget-object p1, p1, Le10;->W:Ld10;

    .line 242
    .line 243
    iget p1, p1, Ld10;->t:I

    .line 244
    .line 245
    new-instance v7, Lkt2;

    .line 246
    .line 247
    invoke-direct {v7, p0, p1, v0}, Lkt2;-><init>(Lqt2;II)V

    .line 248
    .line 249
    .line 250
    invoke-virtual {v7, v9, v10}, Landroid/view/animation/Animation;->setDuration(J)V

    .line 251
    .line 252
    .line 253
    iget-object p1, p0, Lqt2;->mCircleView:La10;

    .line 254
    .line 255
    iput-object v4, p1, La10;->W:Landroid/view/animation/Animation$AnimationListener;

    .line 256
    .line 257
    invoke-virtual {p1}, Landroid/view/View;->clearAnimation()V

    .line 258
    .line 259
    .line 260
    iget-object p1, p0, Lqt2;->mCircleView:La10;

    .line 261
    .line 262
    invoke-virtual {p1, v7}, Landroid/view/View;->startAnimation(Landroid/view/animation/Animation;)V

    .line 263
    .line 264
    .line 265
    iput-object v7, p0, Lqt2;->mAlphaMaxAnimation:Landroid/view/animation/Animation;

    .line 266
    .line 267
    :cond_9
    :goto_1
    const p1, 0x3f4ccccd    # 0.8f

    .line 268
    .line 269
    .line 270
    mul-float v0, v2, p1

    .line 271
    .line 272
    iget-object v4, p0, Lqt2;->mProgress:Le10;

    .line 273
    .line 274
    invoke-static {p1, v0}, Ljava/lang/Math;->min(FF)F

    .line 275
    .line 276
    .line 277
    move-result p1

    .line 278
    iget-object v0, v4, Le10;->W:Ld10;

    .line 279
    .line 280
    iput v6, v0, Ld10;->e:F

    .line 281
    .line 282
    iput p1, v0, Ld10;->f:F

    .line 283
    .line 284
    invoke-virtual {v4}, Landroid/graphics/drawable/Drawable;->invalidateSelf()V

    .line 285
    .line 286
    .line 287
    iget-object p1, p0, Lqt2;->mProgress:Le10;

    .line 288
    .line 289
    invoke-static {v1, v2}, Ljava/lang/Math;->min(FF)F

    .line 290
    .line 291
    .line 292
    move-result v0

    .line 293
    iget-object v1, p1, Le10;->W:Ld10;

    .line 294
    .line 295
    iget v4, v1, Ld10;->p:F

    .line 296
    .line 297
    cmpl-float v4, v0, v4

    .line 298
    .line 299
    if-eqz v4, :cond_a

    .line 300
    .line 301
    iput v0, v1, Ld10;->p:F

    .line 302
    .line 303
    :cond_a
    invoke-virtual {p1}, Landroid/graphics/drawable/Drawable;->invalidateSelf()V

    .line 304
    .line 305
    .line 306
    const p1, 0x3ecccccd    # 0.4f

    .line 307
    .line 308
    .line 309
    mul-float/2addr v2, p1

    .line 310
    const/high16 p1, -0x41800000    # -0.25f

    .line 311
    .line 312
    add-float/2addr v2, p1

    .line 313
    mul-float/2addr v3, v5

    .line 314
    add-float/2addr v3, v2

    .line 315
    const/high16 p1, 0x3f000000    # 0.5f

    .line 316
    .line 317
    mul-float/2addr v3, p1

    .line 318
    iget-object p1, p0, Lqt2;->mProgress:Le10;

    .line 319
    .line 320
    iget-object v0, p1, Le10;->W:Ld10;

    .line 321
    .line 322
    iput v3, v0, Ld10;->g:F

    .line 323
    .line 324
    invoke-virtual {p1}, Landroid/graphics/drawable/Drawable;->invalidateSelf()V

    .line 325
    .line 326
    .line 327
    iget p1, p0, Lqt2;->mCurrentTargetOffsetTop:I

    .line 328
    .line 329
    sub-int/2addr v8, p1

    .line 330
    invoke-virtual {p0, v8}, Lqt2;->setTargetOffsetTopAndBottom(I)V

    .line 331
    .line 332
    .line 333
    return-void
.end method

.method public canChildScrollUp()Z
    .locals 2

    .line 1
    iget-object p0, p0, Lqt2;->mTarget:Landroid/view/View;

    .line 2
    .line 3
    instance-of v0, p0, Landroid/widget/ListView;

    .line 4
    .line 5
    const/4 v1, -0x1

    .line 6
    if-eqz v0, :cond_0

    .line 7
    .line 8
    check-cast p0, Landroid/widget/ListView;

    .line 9
    .line 10
    invoke-virtual {p0, v1}, Landroid/widget/AbsListView;->canScrollList(I)Z

    .line 11
    .line 12
    .line 13
    move-result p0

    .line 14
    return p0

    .line 15
    :cond_0
    invoke-virtual {p0, v1}, Landroid/view/View;->canScrollVertically(I)Z

    .line 16
    .line 17
    .line 18
    move-result p0

    .line 19
    return p0
.end method

.method public final d(ZZ)V
    .locals 2

    .line 1
    iget-boolean v0, p0, Lqt2;->mRefreshing:Z

    .line 2
    .line 3
    if-eq v0, p1, :cond_2

    .line 4
    .line 5
    iput-boolean p2, p0, Lqt2;->mNotify:Z

    .line 6
    .line 7
    invoke-virtual {p0}, Lqt2;->a()V

    .line 8
    .line 9
    .line 10
    iput-boolean p1, p0, Lqt2;->mRefreshing:Z

    .line 11
    .line 12
    if-eqz p1, :cond_1

    .line 13
    .line 14
    iget p1, p0, Lqt2;->mCurrentTargetOffsetTop:I

    .line 15
    .line 16
    iget-object p2, p0, Lqt2;->mRefreshListener:Landroid/view/animation/Animation$AnimationListener;

    .line 17
    .line 18
    iput p1, p0, Lqt2;->mFrom:I

    .line 19
    .line 20
    iget-object p1, p0, Lqt2;->mAnimateToCorrectPosition:Landroid/view/animation/Animation;

    .line 21
    .line 22
    invoke-virtual {p1}, Landroid/view/animation/Animation;->reset()V

    .line 23
    .line 24
    .line 25
    iget-object p1, p0, Lqt2;->mAnimateToCorrectPosition:Landroid/view/animation/Animation;

    .line 26
    .line 27
    const-wide/16 v0, 0xc8

    .line 28
    .line 29
    invoke-virtual {p1, v0, v1}, Landroid/view/animation/Animation;->setDuration(J)V

    .line 30
    .line 31
    .line 32
    iget-object p1, p0, Lqt2;->mAnimateToCorrectPosition:Landroid/view/animation/Animation;

    .line 33
    .line 34
    iget-object v0, p0, Lqt2;->mDecelerateInterpolator:Landroid/view/animation/DecelerateInterpolator;

    .line 35
    .line 36
    invoke-virtual {p1, v0}, Landroid/view/animation/Animation;->setInterpolator(Landroid/view/animation/Interpolator;)V

    .line 37
    .line 38
    .line 39
    if-eqz p2, :cond_0

    .line 40
    .line 41
    iget-object p1, p0, Lqt2;->mCircleView:La10;

    .line 42
    .line 43
    iput-object p2, p1, La10;->W:Landroid/view/animation/Animation$AnimationListener;

    .line 44
    .line 45
    :cond_0
    iget-object p1, p0, Lqt2;->mCircleView:La10;

    .line 46
    .line 47
    invoke-virtual {p1}, Landroid/view/View;->clearAnimation()V

    .line 48
    .line 49
    .line 50
    iget-object p1, p0, Lqt2;->mCircleView:La10;

    .line 51
    .line 52
    iget-object p0, p0, Lqt2;->mAnimateToCorrectPosition:Landroid/view/animation/Animation;

    .line 53
    .line 54
    invoke-virtual {p1, p0}, Landroid/view/View;->startAnimation(Landroid/view/animation/Animation;)V

    .line 55
    .line 56
    .line 57
    return-void

    .line 58
    :cond_1
    iget-object p1, p0, Lqt2;->mRefreshListener:Landroid/view/animation/Animation$AnimationListener;

    .line 59
    .line 60
    invoke-virtual {p0, p1}, Lqt2;->startScaleDownAnimation(Landroid/view/animation/Animation$AnimationListener;)V

    .line 61
    .line 62
    .line 63
    :cond_2
    return-void
.end method

.method public dispatchNestedFling(FFZ)Z
    .locals 0

    .line 1
    iget-object p0, p0, Lqt2;->mNestedScrollingChildHelper:Ljv1;

    .line 2
    .line 3
    invoke-virtual {p0, p1, p2, p3}, Ljv1;->a(FFZ)Z

    .line 4
    .line 5
    .line 6
    move-result p0

    .line 7
    return p0
.end method

.method public dispatchNestedPreFling(FF)Z
    .locals 0

    .line 1
    iget-object p0, p0, Lqt2;->mNestedScrollingChildHelper:Ljv1;

    .line 2
    .line 3
    invoke-virtual {p0, p1, p2}, Ljv1;->b(FF)Z

    .line 4
    .line 5
    .line 6
    move-result p0

    .line 7
    return p0
.end method

.method public dispatchNestedPreScroll(II[I[I)Z
    .locals 6

    .line 13
    iget-object v0, p0, Lqt2;->mNestedScrollingChildHelper:Ljv1;

    const/4 v5, 0x0

    move v1, p1

    move v2, p2

    move-object v3, p3

    move-object v4, p4

    .line 14
    invoke-virtual/range {v0 .. v5}, Ljv1;->c(II[I[II)Z

    move-result p0

    return p0
.end method

.method public dispatchNestedPreScroll(II[I[II)Z
    .locals 0

    .line 1
    if-nez p5, :cond_0

    .line 2
    .line 3
    invoke-virtual {p0, p1, p2, p3, p4}, Lqt2;->dispatchNestedPreScroll(II[I[I)Z

    .line 4
    .line 5
    .line 6
    move-result p0

    .line 7
    if-eqz p0, :cond_0

    .line 8
    .line 9
    const/4 p0, 0x1

    .line 10
    return p0

    .line 11
    :cond_0
    const/4 p0, 0x0

    .line 12
    return p0
.end method

.method public dispatchNestedScroll(IIII[II[I)V
    .locals 0

    if-nez p6, :cond_0

    .line 22
    iget-object p0, p0, Lqt2;->mNestedScrollingChildHelper:Ljv1;

    .line 23
    invoke-virtual/range {p0 .. p7}, Ljv1;->d(IIII[II[I)Z

    :cond_0
    return-void
.end method

.method public dispatchNestedScroll(IIII[I)Z
    .locals 8

    .line 24
    iget-object v0, p0, Lqt2;->mNestedScrollingChildHelper:Ljv1;

    const/4 v6, 0x0

    const/4 v7, 0x0

    move v1, p1

    move v2, p2

    move v3, p3

    move v4, p4

    move-object v5, p5

    .line 25
    invoke-virtual/range {v0 .. v7}, Ljv1;->d(IIII[II[I)Z

    move-result p0

    return p0
.end method

.method public dispatchNestedScroll(IIII[II)Z
    .locals 8

    .line 1
    if-nez p6, :cond_0

    .line 2
    .line 3
    iget-object v0, p0, Lqt2;->mNestedScrollingChildHelper:Ljv1;

    .line 4
    .line 5
    const/4 v7, 0x0

    .line 6
    move v1, p1

    .line 7
    move v2, p2

    .line 8
    move v3, p3

    .line 9
    move v4, p4

    .line 10
    move-object v5, p5

    .line 11
    move v6, p6

    .line 12
    invoke-virtual/range {v0 .. v7}, Ljv1;->d(IIII[II[I)Z

    .line 13
    .line 14
    .line 15
    move-result p0

    .line 16
    if-eqz p0, :cond_0

    .line 17
    .line 18
    const/4 p0, 0x1

    .line 19
    return p0

    .line 20
    :cond_0
    const/4 p0, 0x0

    .line 21
    return p0
.end method

.method public final e(F)V
    .locals 3

    .line 1
    iget v0, p0, Lqt2;->mInitialDownY:F

    .line 2
    .line 3
    sub-float/2addr p1, v0

    .line 4
    iget v1, p0, Lqt2;->mTouchSlop:I

    .line 5
    .line 6
    int-to-float v2, v1

    .line 7
    cmpl-float p1, p1, v2

    .line 8
    .line 9
    if-lez p1, :cond_0

    .line 10
    .line 11
    iget-boolean p1, p0, Lqt2;->mIsBeingDragged:Z

    .line 12
    .line 13
    if-nez p1, :cond_0

    .line 14
    .line 15
    int-to-float p1, v1

    .line 16
    add-float/2addr v0, p1

    .line 17
    iput v0, p0, Lqt2;->mInitialMotionY:F

    .line 18
    .line 19
    const/4 p1, 0x1

    .line 20
    iput-boolean p1, p0, Lqt2;->mIsBeingDragged:Z

    .line 21
    .line 22
    iget-object p0, p0, Lqt2;->mProgress:Le10;

    .line 23
    .line 24
    const/16 p1, 0x4c

    .line 25
    .line 26
    invoke-virtual {p0, p1}, Le10;->setAlpha(I)V

    .line 27
    .line 28
    .line 29
    :cond_0
    return-void
.end method

.method public getChildDrawingOrder(II)I
    .locals 0

    .line 1
    iget p0, p0, Lqt2;->mCircleViewIndex:I

    .line 2
    .line 3
    if-ltz p0, :cond_1

    .line 4
    .line 5
    add-int/lit8 p1, p1, -0x1

    .line 6
    .line 7
    if-ne p2, p1, :cond_0

    .line 8
    .line 9
    return p0

    .line 10
    :cond_0
    if-lt p2, p0, :cond_1

    .line 11
    .line 12
    add-int/lit8 p2, p2, 0x1

    .line 13
    .line 14
    :cond_1
    return p2
.end method

.method public getNestedScrollAxes()I
    .locals 1

    .line 1
    iget-object p0, p0, Lqt2;->mNestedScrollingParentHelper:Lmv1;

    .line 2
    .line 3
    iget v0, p0, Lmv1;->a:I

    .line 4
    .line 5
    iget p0, p0, Lmv1;->b:I

    .line 6
    .line 7
    or-int/2addr v0, p0

    .line 8
    return v0
.end method

.method public getProgressCircleDiameter()I
    .locals 0

    .line 1
    iget p0, p0, Lqt2;->mCircleDiameter:I

    .line 2
    .line 3
    return p0
.end method

.method public getProgressViewEndOffset()I
    .locals 0

    .line 1
    iget p0, p0, Lqt2;->mSpinnerOffsetEnd:I

    .line 2
    .line 3
    return p0
.end method

.method public getProgressViewStartOffset()I
    .locals 0

    .line 1
    iget p0, p0, Lqt2;->mOriginalOffsetTop:I

    .line 2
    .line 3
    return p0
.end method

.method public hasNestedScrollingParent()Z
    .locals 1

    .line 13
    iget-object p0, p0, Lqt2;->mNestedScrollingChildHelper:Ljv1;

    const/4 v0, 0x0

    .line 14
    invoke-virtual {p0, v0}, Ljv1;->e(I)Landroid/view/ViewParent;

    move-result-object p0

    if-eqz p0, :cond_0

    const/4 p0, 0x1

    return p0

    :cond_0
    return v0
.end method

.method public hasNestedScrollingParent(I)Z
    .locals 0

    .line 1
    if-nez p1, :cond_0

    .line 2
    .line 3
    invoke-virtual {p0}, Lqt2;->hasNestedScrollingParent()Z

    .line 4
    .line 5
    .line 6
    move-result p0

    .line 7
    if-eqz p0, :cond_0

    .line 8
    .line 9
    const/4 p0, 0x1

    .line 10
    return p0

    .line 11
    :cond_0
    const/4 p0, 0x0

    .line 12
    return p0
.end method

.method public isNestedScrollingEnabled()Z
    .locals 0

    .line 1
    iget-object p0, p0, Lqt2;->mNestedScrollingChildHelper:Ljv1;

    .line 2
    .line 3
    iget-boolean p0, p0, Ljv1;->d:Z

    .line 4
    .line 5
    return p0
.end method

.method public isRefreshing()Z
    .locals 0

    .line 1
    iget-boolean p0, p0, Lqt2;->mRefreshing:Z

    .line 2
    .line 3
    return p0
.end method

.method public moveToStart(F)V
    .locals 2

    .line 1
    iget v0, p0, Lqt2;->mFrom:I

    .line 2
    .line 3
    iget v1, p0, Lqt2;->mOriginalOffsetTop:I

    .line 4
    .line 5
    sub-int/2addr v1, v0

    .line 6
    int-to-float v1, v1

    .line 7
    mul-float/2addr v1, p1

    .line 8
    float-to-int p1, v1

    .line 9
    add-int/2addr v0, p1

    .line 10
    iget-object p1, p0, Lqt2;->mCircleView:La10;

    .line 11
    .line 12
    invoke-virtual {p1}, Landroid/view/View;->getTop()I

    .line 13
    .line 14
    .line 15
    move-result p1

    .line 16
    sub-int/2addr v0, p1

    .line 17
    invoke-virtual {p0, v0}, Lqt2;->setTargetOffsetTopAndBottom(I)V

    .line 18
    .line 19
    .line 20
    return-void
.end method

.method public onDetachedFromWindow()V
    .locals 0

    .line 1
    invoke-super {p0}, Landroid/view/ViewGroup;->onDetachedFromWindow()V

    .line 2
    .line 3
    .line 4
    invoke-virtual {p0}, Lqt2;->reset()V

    .line 5
    .line 6
    .line 7
    return-void
.end method

.method public onInterceptTouchEvent(Landroid/view/MotionEvent;)Z
    .locals 5

    .line 1
    invoke-virtual {p0}, Lqt2;->a()V

    .line 2
    .line 3
    .line 4
    invoke-virtual {p1}, Landroid/view/MotionEvent;->getActionMasked()I

    .line 5
    .line 6
    .line 7
    move-result v0

    .line 8
    iget-boolean v1, p0, Lqt2;->mReturningToStart:Z

    .line 9
    .line 10
    const/4 v2, 0x0

    .line 11
    if-eqz v1, :cond_0

    .line 12
    .line 13
    if-nez v0, :cond_0

    .line 14
    .line 15
    iput-boolean v2, p0, Lqt2;->mReturningToStart:Z

    .line 16
    .line 17
    :cond_0
    invoke-virtual {p0}, Landroid/view/View;->isEnabled()Z

    .line 18
    .line 19
    .line 20
    move-result v1

    .line 21
    if-eqz v1, :cond_7

    .line 22
    .line 23
    iget-boolean v1, p0, Lqt2;->mReturningToStart:Z

    .line 24
    .line 25
    if-nez v1, :cond_7

    .line 26
    .line 27
    invoke-virtual {p0}, Lqt2;->canChildScrollUp()Z

    .line 28
    .line 29
    .line 30
    move-result v1

    .line 31
    if-nez v1, :cond_7

    .line 32
    .line 33
    iget-boolean v1, p0, Lqt2;->mRefreshing:Z

    .line 34
    .line 35
    if-nez v1, :cond_7

    .line 36
    .line 37
    iget-boolean v1, p0, Lqt2;->mNestedScrollInProgress:Z

    .line 38
    .line 39
    if-nez v1, :cond_7

    .line 40
    .line 41
    if-eqz v0, :cond_5

    .line 42
    .line 43
    const/4 v1, 0x1

    .line 44
    const/4 v3, -0x1

    .line 45
    if-eq v0, v1, :cond_4

    .line 46
    .line 47
    const/4 v4, 0x2

    .line 48
    if-eq v0, v4, :cond_2

    .line 49
    .line 50
    const/4 v4, 0x3

    .line 51
    if-eq v0, v4, :cond_4

    .line 52
    .line 53
    const/4 v3, 0x6

    .line 54
    if-ne v0, v3, :cond_6

    .line 55
    .line 56
    invoke-virtual {p1}, Landroid/view/MotionEvent;->getActionIndex()I

    .line 57
    .line 58
    .line 59
    move-result v0

    .line 60
    invoke-virtual {p1, v0}, Landroid/view/MotionEvent;->getPointerId(I)I

    .line 61
    .line 62
    .line 63
    move-result v3

    .line 64
    iget v4, p0, Lqt2;->mActivePointerId:I

    .line 65
    .line 66
    if-ne v3, v4, :cond_6

    .line 67
    .line 68
    if-nez v0, :cond_1

    .line 69
    .line 70
    move v2, v1

    .line 71
    :cond_1
    invoke-virtual {p1, v2}, Landroid/view/MotionEvent;->getPointerId(I)I

    .line 72
    .line 73
    .line 74
    move-result p1

    .line 75
    iput p1, p0, Lqt2;->mActivePointerId:I

    .line 76
    .line 77
    goto :goto_0

    .line 78
    :cond_2
    iget v0, p0, Lqt2;->mActivePointerId:I

    .line 79
    .line 80
    if-ne v0, v3, :cond_3

    .line 81
    .line 82
    sget-object p0, Lqt2;->LOG_TAG:Ljava/lang/String;

    .line 83
    .line 84
    const-string p1, "Got ACTION_MOVE event but don\'t have an active pointer id."

    .line 85
    .line 86
    invoke-static {p0, p1}, Landroid/util/Log;->e(Ljava/lang/String;Ljava/lang/String;)I

    .line 87
    .line 88
    .line 89
    return v2

    .line 90
    :cond_3
    invoke-virtual {p1, v0}, Landroid/view/MotionEvent;->findPointerIndex(I)I

    .line 91
    .line 92
    .line 93
    move-result v0

    .line 94
    if-ltz v0, :cond_7

    .line 95
    .line 96
    invoke-virtual {p1, v0}, Landroid/view/MotionEvent;->getY(I)F

    .line 97
    .line 98
    .line 99
    move-result p1

    .line 100
    invoke-virtual {p0, p1}, Lqt2;->e(F)V

    .line 101
    .line 102
    .line 103
    goto :goto_0

    .line 104
    :cond_4
    iput-boolean v2, p0, Lqt2;->mIsBeingDragged:Z

    .line 105
    .line 106
    iput v3, p0, Lqt2;->mActivePointerId:I

    .line 107
    .line 108
    goto :goto_0

    .line 109
    :cond_5
    iget v0, p0, Lqt2;->mOriginalOffsetTop:I

    .line 110
    .line 111
    iget-object v1, p0, Lqt2;->mCircleView:La10;

    .line 112
    .line 113
    invoke-virtual {v1}, Landroid/view/View;->getTop()I

    .line 114
    .line 115
    .line 116
    move-result v1

    .line 117
    sub-int/2addr v0, v1

    .line 118
    invoke-virtual {p0, v0}, Lqt2;->setTargetOffsetTopAndBottom(I)V

    .line 119
    .line 120
    .line 121
    invoke-virtual {p1, v2}, Landroid/view/MotionEvent;->getPointerId(I)I

    .line 122
    .line 123
    .line 124
    move-result v0

    .line 125
    iput v0, p0, Lqt2;->mActivePointerId:I

    .line 126
    .line 127
    iput-boolean v2, p0, Lqt2;->mIsBeingDragged:Z

    .line 128
    .line 129
    invoke-virtual {p1, v0}, Landroid/view/MotionEvent;->findPointerIndex(I)I

    .line 130
    .line 131
    .line 132
    move-result v0

    .line 133
    if-ltz v0, :cond_7

    .line 134
    .line 135
    invoke-virtual {p1, v0}, Landroid/view/MotionEvent;->getY(I)F

    .line 136
    .line 137
    .line 138
    move-result p1

    .line 139
    iput p1, p0, Lqt2;->mInitialDownY:F

    .line 140
    .line 141
    :cond_6
    :goto_0
    iget-boolean p0, p0, Lqt2;->mIsBeingDragged:Z

    .line 142
    .line 143
    return p0

    .line 144
    :cond_7
    return v2
.end method

.method public onLayout(ZIIII)V
    .locals 2

    .line 1
    invoke-virtual {p0}, Landroid/view/View;->getMeasuredWidth()I

    .line 2
    .line 3
    .line 4
    move-result p1

    .line 5
    invoke-virtual {p0}, Landroid/view/View;->getMeasuredHeight()I

    .line 6
    .line 7
    .line 8
    move-result p2

    .line 9
    invoke-virtual {p0}, Landroid/view/ViewGroup;->getChildCount()I

    .line 10
    .line 11
    .line 12
    move-result p3

    .line 13
    if-eqz p3, :cond_1

    .line 14
    .line 15
    iget-object p3, p0, Lqt2;->mTarget:Landroid/view/View;

    .line 16
    .line 17
    if-nez p3, :cond_0

    .line 18
    .line 19
    invoke-virtual {p0}, Lqt2;->a()V

    .line 20
    .line 21
    .line 22
    :cond_0
    iget-object p3, p0, Lqt2;->mTarget:Landroid/view/View;

    .line 23
    .line 24
    if-nez p3, :cond_2

    .line 25
    .line 26
    :cond_1
    return-void

    .line 27
    :cond_2
    invoke-virtual {p0}, Landroid/view/View;->getPaddingLeft()I

    .line 28
    .line 29
    .line 30
    move-result p4

    .line 31
    invoke-virtual {p0}, Landroid/view/View;->getPaddingTop()I

    .line 32
    .line 33
    .line 34
    move-result p5

    .line 35
    invoke-virtual {p0}, Landroid/view/View;->getPaddingLeft()I

    .line 36
    .line 37
    .line 38
    move-result v0

    .line 39
    sub-int v0, p1, v0

    .line 40
    .line 41
    invoke-virtual {p0}, Landroid/view/View;->getPaddingRight()I

    .line 42
    .line 43
    .line 44
    move-result v1

    .line 45
    sub-int/2addr v0, v1

    .line 46
    invoke-virtual {p0}, Landroid/view/View;->getPaddingTop()I

    .line 47
    .line 48
    .line 49
    move-result v1

    .line 50
    sub-int/2addr p2, v1

    .line 51
    invoke-virtual {p0}, Landroid/view/View;->getPaddingBottom()I

    .line 52
    .line 53
    .line 54
    move-result v1

    .line 55
    sub-int/2addr p2, v1

    .line 56
    add-int/2addr v0, p4

    .line 57
    add-int/2addr p2, p5

    .line 58
    invoke-virtual {p3, p4, p5, v0, p2}, Landroid/view/View;->layout(IIII)V

    .line 59
    .line 60
    .line 61
    iget-object p2, p0, Lqt2;->mCircleView:La10;

    .line 62
    .line 63
    invoke-virtual {p2}, Landroid/view/View;->getMeasuredWidth()I

    .line 64
    .line 65
    .line 66
    move-result p2

    .line 67
    iget-object p3, p0, Lqt2;->mCircleView:La10;

    .line 68
    .line 69
    invoke-virtual {p3}, Landroid/view/View;->getMeasuredHeight()I

    .line 70
    .line 71
    .line 72
    move-result p3

    .line 73
    iget-object p4, p0, Lqt2;->mCircleView:La10;

    .line 74
    .line 75
    div-int/lit8 p1, p1, 0x2

    .line 76
    .line 77
    div-int/lit8 p2, p2, 0x2

    .line 78
    .line 79
    sub-int p5, p1, p2

    .line 80
    .line 81
    iget p0, p0, Lqt2;->mCurrentTargetOffsetTop:I

    .line 82
    .line 83
    add-int/2addr p1, p2

    .line 84
    add-int/2addr p3, p0

    .line 85
    invoke-virtual {p4, p5, p0, p1, p3}, Landroid/view/View;->layout(IIII)V

    .line 86
    .line 87
    .line 88
    return-void
.end method

.method public onMeasure(II)V
    .locals 3

    .line 1
    invoke-super {p0, p1, p2}, Landroid/view/View;->onMeasure(II)V

    .line 2
    .line 3
    .line 4
    iget-object p1, p0, Lqt2;->mTarget:Landroid/view/View;

    .line 5
    .line 6
    if-nez p1, :cond_0

    .line 7
    .line 8
    invoke-virtual {p0}, Lqt2;->a()V

    .line 9
    .line 10
    .line 11
    :cond_0
    iget-object p1, p0, Lqt2;->mTarget:Landroid/view/View;

    .line 12
    .line 13
    if-eqz p1, :cond_2

    .line 14
    .line 15
    invoke-virtual {p0}, Landroid/view/View;->getMeasuredWidth()I

    .line 16
    .line 17
    .line 18
    move-result p2

    .line 19
    invoke-virtual {p0}, Landroid/view/View;->getPaddingLeft()I

    .line 20
    .line 21
    .line 22
    move-result v0

    .line 23
    sub-int/2addr p2, v0

    .line 24
    invoke-virtual {p0}, Landroid/view/View;->getPaddingRight()I

    .line 25
    .line 26
    .line 27
    move-result v0

    .line 28
    sub-int/2addr p2, v0

    .line 29
    const/high16 v0, 0x40000000    # 2.0f

    .line 30
    .line 31
    invoke-static {p2, v0}, Landroid/view/View$MeasureSpec;->makeMeasureSpec(II)I

    .line 32
    .line 33
    .line 34
    move-result p2

    .line 35
    invoke-virtual {p0}, Landroid/view/View;->getMeasuredHeight()I

    .line 36
    .line 37
    .line 38
    move-result v1

    .line 39
    invoke-virtual {p0}, Landroid/view/View;->getPaddingTop()I

    .line 40
    .line 41
    .line 42
    move-result v2

    .line 43
    sub-int/2addr v1, v2

    .line 44
    invoke-virtual {p0}, Landroid/view/View;->getPaddingBottom()I

    .line 45
    .line 46
    .line 47
    move-result v2

    .line 48
    sub-int/2addr v1, v2

    .line 49
    invoke-static {v1, v0}, Landroid/view/View$MeasureSpec;->makeMeasureSpec(II)I

    .line 50
    .line 51
    .line 52
    move-result v1

    .line 53
    invoke-virtual {p1, p2, v1}, Landroid/view/View;->measure(II)V

    .line 54
    .line 55
    .line 56
    iget-object p1, p0, Lqt2;->mCircleView:La10;

    .line 57
    .line 58
    iget p2, p0, Lqt2;->mCircleDiameter:I

    .line 59
    .line 60
    invoke-static {p2, v0}, Landroid/view/View$MeasureSpec;->makeMeasureSpec(II)I

    .line 61
    .line 62
    .line 63
    move-result p2

    .line 64
    iget v1, p0, Lqt2;->mCircleDiameter:I

    .line 65
    .line 66
    invoke-static {v1, v0}, Landroid/view/View$MeasureSpec;->makeMeasureSpec(II)I

    .line 67
    .line 68
    .line 69
    move-result v0

    .line 70
    invoke-virtual {p1, p2, v0}, Landroid/view/View;->measure(II)V

    .line 71
    .line 72
    .line 73
    const/4 p1, -0x1

    .line 74
    iput p1, p0, Lqt2;->mCircleViewIndex:I

    .line 75
    .line 76
    const/4 p1, 0x0

    .line 77
    :goto_0
    invoke-virtual {p0}, Landroid/view/ViewGroup;->getChildCount()I

    .line 78
    .line 79
    .line 80
    move-result p2

    .line 81
    if-ge p1, p2, :cond_2

    .line 82
    .line 83
    invoke-virtual {p0, p1}, Landroid/view/ViewGroup;->getChildAt(I)Landroid/view/View;

    .line 84
    .line 85
    .line 86
    move-result-object p2

    .line 87
    iget-object v0, p0, Lqt2;->mCircleView:La10;

    .line 88
    .line 89
    if-ne p2, v0, :cond_1

    .line 90
    .line 91
    iput p1, p0, Lqt2;->mCircleViewIndex:I

    .line 92
    .line 93
    return-void

    .line 94
    :cond_1
    add-int/lit8 p1, p1, 0x1

    .line 95
    .line 96
    goto :goto_0

    .line 97
    :cond_2
    return-void
.end method

.method public onNestedFling(Landroid/view/View;FFZ)Z
    .locals 0

    .line 1
    invoke-virtual {p0, p2, p3, p4}, Lqt2;->dispatchNestedFling(FFZ)Z

    .line 2
    .line 3
    .line 4
    move-result p0

    .line 5
    return p0
.end method

.method public onNestedPreFling(Landroid/view/View;FF)Z
    .locals 0

    .line 1
    invoke-virtual {p0, p2, p3}, Lqt2;->dispatchNestedPreFling(FF)Z

    .line 2
    .line 3
    .line 4
    move-result p0

    .line 5
    return p0
.end method

.method public onNestedPreScroll(Landroid/view/View;II[I)V
    .locals 4

    .line 1
    const/4 p1, 0x0

    .line 2
    const/4 v0, 0x1

    .line 3
    if-lez p3, :cond_1

    .line 4
    .line 5
    iget v1, p0, Lqt2;->mTotalUnconsumed:F

    .line 6
    .line 7
    cmpl-float v2, v1, p1

    .line 8
    .line 9
    if-lez v2, :cond_1

    .line 10
    .line 11
    int-to-float v2, p3

    .line 12
    cmpl-float v3, v2, v1

    .line 13
    .line 14
    if-lez v3, :cond_0

    .line 15
    .line 16
    float-to-int v1, v1

    .line 17
    aput v1, p4, v0

    .line 18
    .line 19
    iput p1, p0, Lqt2;->mTotalUnconsumed:F

    .line 20
    .line 21
    move v1, p1

    .line 22
    goto :goto_0

    .line 23
    :cond_0
    sub-float/2addr v1, v2

    .line 24
    iput v1, p0, Lqt2;->mTotalUnconsumed:F

    .line 25
    .line 26
    aput p3, p4, v0

    .line 27
    .line 28
    :goto_0
    invoke-virtual {p0, v1}, Lqt2;->c(F)V

    .line 29
    .line 30
    .line 31
    :cond_1
    iget-boolean v1, p0, Lqt2;->mUsingCustomStart:Z

    .line 32
    .line 33
    if-eqz v1, :cond_2

    .line 34
    .line 35
    if-lez p3, :cond_2

    .line 36
    .line 37
    iget v1, p0, Lqt2;->mTotalUnconsumed:F

    .line 38
    .line 39
    cmpl-float p1, v1, p1

    .line 40
    .line 41
    if-nez p1, :cond_2

    .line 42
    .line 43
    aget p1, p4, v0

    .line 44
    .line 45
    sub-int p1, p3, p1

    .line 46
    .line 47
    invoke-static {p1}, Ljava/lang/Math;->abs(I)I

    .line 48
    .line 49
    .line 50
    move-result p1

    .line 51
    if-lez p1, :cond_2

    .line 52
    .line 53
    iget-object p1, p0, Lqt2;->mCircleView:La10;

    .line 54
    .line 55
    const/16 v1, 0x8

    .line 56
    .line 57
    invoke-virtual {p1, v1}, Landroid/view/View;->setVisibility(I)V

    .line 58
    .line 59
    .line 60
    :cond_2
    iget-object p1, p0, Lqt2;->mParentScrollConsumed:[I

    .line 61
    .line 62
    const/4 v1, 0x0

    .line 63
    aget v2, p4, v1

    .line 64
    .line 65
    sub-int/2addr p2, v2

    .line 66
    aget v2, p4, v0

    .line 67
    .line 68
    sub-int/2addr p3, v2

    .line 69
    const/4 v2, 0x0

    .line 70
    invoke-virtual {p0, p2, p3, p1, v2}, Lqt2;->dispatchNestedPreScroll(II[I[I)Z

    .line 71
    .line 72
    .line 73
    move-result p0

    .line 74
    if-eqz p0, :cond_3

    .line 75
    .line 76
    aget p0, p4, v1

    .line 77
    .line 78
    aget p2, p1, v1

    .line 79
    .line 80
    add-int/2addr p0, p2

    .line 81
    aput p0, p4, v1

    .line 82
    .line 83
    aget p0, p4, v0

    .line 84
    .line 85
    aget p1, p1, v0

    .line 86
    .line 87
    add-int/2addr p0, p1

    .line 88
    aput p0, p4, v0

    .line 89
    .line 90
    :cond_3
    return-void
.end method

.method public onNestedPreScroll(Landroid/view/View;II[II)V
    .locals 0

    if-nez p5, :cond_0

    .line 91
    invoke-virtual {p0, p1, p2, p3, p4}, Lqt2;->onNestedPreScroll(Landroid/view/View;II[I)V

    :cond_0
    return-void
.end method

.method public onNestedScroll(Landroid/view/View;IIII)V
    .locals 8

    const/4 v6, 0x0

    .line 61
    iget-object v7, p0, Lqt2;->mNestedScrollingV2ConsumedCompat:[I

    move-object v0, p0

    move-object v1, p1

    move v2, p2

    move v3, p3

    move v4, p4

    move v5, p5

    invoke-virtual/range {v0 .. v7}, Lqt2;->onNestedScroll(Landroid/view/View;IIIII[I)V

    return-void
.end method

.method public onNestedScroll(Landroid/view/View;IIIII)V
    .locals 8

    .line 60
    iget-object v7, p0, Lqt2;->mNestedScrollingV2ConsumedCompat:[I

    move-object v0, p0

    move-object v1, p1

    move v2, p2

    move v3, p3

    move v4, p4

    move v5, p5

    move v6, p6

    invoke-virtual/range {v0 .. v7}, Lqt2;->onNestedScroll(Landroid/view/View;IIIII[I)V

    return-void
.end method

.method public onNestedScroll(Landroid/view/View;IIIII[I)V
    .locals 9

    .line 1
    if-nez p6, :cond_1

    .line 2
    .line 3
    const/4 p1, 0x1

    .line 4
    aget v0, p7, p1

    .line 5
    .line 6
    iget-object v6, p0, Lqt2;->mParentOffsetInWindow:[I

    .line 7
    .line 8
    move-object v1, p0

    .line 9
    move v2, p2

    .line 10
    move v3, p3

    .line 11
    move v4, p4

    .line 12
    move v5, p5

    .line 13
    move v7, p6

    .line 14
    move-object/from16 v8, p7

    .line 15
    .line 16
    invoke-virtual/range {v1 .. v8}, Lqt2;->dispatchNestedScroll(IIII[II[I)V

    .line 17
    .line 18
    .line 19
    aget p2, p7, p1

    .line 20
    .line 21
    sub-int/2addr p2, v0

    .line 22
    sub-int p2, p5, p2

    .line 23
    .line 24
    if-nez p2, :cond_0

    .line 25
    .line 26
    iget-object p3, p0, Lqt2;->mParentOffsetInWindow:[I

    .line 27
    .line 28
    aget p3, p3, p1

    .line 29
    .line 30
    add-int/2addr p5, p3

    .line 31
    goto :goto_0

    .line 32
    :cond_0
    move p5, p2

    .line 33
    :goto_0
    if-gez p5, :cond_1

    .line 34
    .line 35
    invoke-virtual {p0}, Lqt2;->canChildScrollUp()Z

    .line 36
    .line 37
    .line 38
    move-result p3

    .line 39
    if-nez p3, :cond_1

    .line 40
    .line 41
    iget p3, p0, Lqt2;->mTotalUnconsumed:F

    .line 42
    .line 43
    invoke-static {p5}, Ljava/lang/Math;->abs(I)I

    .line 44
    .line 45
    .line 46
    move-result p4

    .line 47
    int-to-float p4, p4

    .line 48
    add-float/2addr p3, p4

    .line 49
    iput p3, p0, Lqt2;->mTotalUnconsumed:F

    .line 50
    .line 51
    invoke-virtual {p0, p3}, Lqt2;->c(F)V

    .line 52
    .line 53
    .line 54
    aget p0, p7, p1

    .line 55
    .line 56
    add-int/2addr p0, p2

    .line 57
    aput p0, p7, p1

    .line 58
    .line 59
    :cond_1
    return-void
.end method

.method public onNestedScrollAccepted(Landroid/view/View;Landroid/view/View;I)V
    .locals 0

    .line 1
    iget-object p1, p0, Lqt2;->mNestedScrollingParentHelper:Lmv1;

    .line 2
    .line 3
    iput p3, p1, Lmv1;->a:I

    .line 4
    .line 5
    and-int/lit8 p3, p3, 0x2

    .line 6
    .line 7
    invoke-virtual {p0, p3}, Lqt2;->startNestedScroll(I)Z

    .line 8
    .line 9
    .line 10
    const/4 p1, 0x0

    .line 11
    iput p1, p0, Lqt2;->mTotalUnconsumed:F

    .line 12
    .line 13
    const/4 p1, 0x1

    .line 14
    iput-boolean p1, p0, Lqt2;->mNestedScrollInProgress:Z

    .line 15
    .line 16
    return-void
.end method

.method public onNestedScrollAccepted(Landroid/view/View;Landroid/view/View;II)V
    .locals 0

    if-nez p4, :cond_0

    .line 17
    invoke-virtual {p0, p1, p2, p3}, Lqt2;->onNestedScrollAccepted(Landroid/view/View;Landroid/view/View;I)V

    :cond_0
    return-void
.end method

.method public onRestoreInstanceState(Landroid/os/Parcelable;)V
    .locals 1

    .line 1
    check-cast p1, Lpt2;

    .line 2
    .line 3
    invoke-virtual {p1}, Landroid/view/AbsSavedState;->getSuperState()Landroid/os/Parcelable;

    .line 4
    .line 5
    .line 6
    move-result-object v0

    .line 7
    invoke-super {p0, v0}, Landroid/view/View;->onRestoreInstanceState(Landroid/os/Parcelable;)V

    .line 8
    .line 9
    .line 10
    iget-boolean p1, p1, Lpt2;->W:Z

    .line 11
    .line 12
    invoke-virtual {p0, p1}, Lqt2;->setRefreshing(Z)V

    .line 13
    .line 14
    .line 15
    return-void
.end method

.method public onSaveInstanceState()Landroid/os/Parcelable;
    .locals 2

    .line 1
    invoke-super {p0}, Landroid/view/View;->onSaveInstanceState()Landroid/os/Parcelable;

    .line 2
    .line 3
    .line 4
    move-result-object v0

    .line 5
    new-instance v1, Lpt2;

    .line 6
    .line 7
    iget-boolean p0, p0, Lqt2;->mRefreshing:Z

    .line 8
    .line 9
    invoke-direct {v1, v0, p0}, Lpt2;-><init>(Landroid/os/Parcelable;Z)V

    .line 10
    .line 11
    .line 12
    return-object v1
.end method

.method public onStartNestedScroll(Landroid/view/View;Landroid/view/View;I)Z
    .locals 0

    .line 1
    invoke-virtual {p0}, Landroid/view/View;->isEnabled()Z

    .line 2
    .line 3
    .line 4
    move-result p1

    .line 5
    if-eqz p1, :cond_0

    .line 6
    .line 7
    iget-boolean p1, p0, Lqt2;->mReturningToStart:Z

    .line 8
    .line 9
    if-nez p1, :cond_0

    .line 10
    .line 11
    iget-boolean p0, p0, Lqt2;->mRefreshing:Z

    .line 12
    .line 13
    if-nez p0, :cond_0

    .line 14
    .line 15
    and-int/lit8 p3, p3, 0x2

    .line 16
    .line 17
    if-eqz p3, :cond_0

    .line 18
    .line 19
    const/4 p0, 0x1

    .line 20
    return p0

    .line 21
    :cond_0
    const/4 p0, 0x0

    .line 22
    return p0
.end method

.method public onStartNestedScroll(Landroid/view/View;Landroid/view/View;II)Z
    .locals 0

    if-nez p4, :cond_0

    .line 23
    invoke-virtual {p0, p1, p2, p3}, Lqt2;->onStartNestedScroll(Landroid/view/View;Landroid/view/View;I)Z

    move-result p0

    return p0

    :cond_0
    const/4 p0, 0x0

    return p0
.end method

.method public onStopNestedScroll(Landroid/view/View;)V
    .locals 2

    .line 1
    iget-object p1, p0, Lqt2;->mNestedScrollingParentHelper:Lmv1;

    .line 2
    .line 3
    const/4 v0, 0x0

    .line 4
    iput v0, p1, Lmv1;->a:I

    .line 5
    .line 6
    iput-boolean v0, p0, Lqt2;->mNestedScrollInProgress:Z

    .line 7
    .line 8
    iget p1, p0, Lqt2;->mTotalUnconsumed:F

    .line 9
    .line 10
    const/4 v0, 0x0

    .line 11
    cmpl-float v1, p1, v0

    .line 12
    .line 13
    if-lez v1, :cond_0

    .line 14
    .line 15
    invoke-virtual {p0, p1}, Lqt2;->b(F)V

    .line 16
    .line 17
    .line 18
    iput v0, p0, Lqt2;->mTotalUnconsumed:F

    .line 19
    .line 20
    :cond_0
    invoke-virtual {p0}, Lqt2;->stopNestedScroll()V

    .line 21
    .line 22
    .line 23
    return-void
.end method

.method public onStopNestedScroll(Landroid/view/View;I)V
    .locals 0

    if-nez p2, :cond_0

    .line 24
    invoke-virtual {p0, p1}, Lqt2;->onStopNestedScroll(Landroid/view/View;)V

    :cond_0
    return-void
.end method

.method public onTouchEvent(Landroid/view/MotionEvent;)Z
    .locals 5

    .line 1
    invoke-virtual {p1}, Landroid/view/MotionEvent;->getActionMasked()I

    .line 2
    .line 3
    .line 4
    move-result v0

    .line 5
    iget-boolean v1, p0, Lqt2;->mReturningToStart:Z

    .line 6
    .line 7
    const/4 v2, 0x0

    .line 8
    if-eqz v1, :cond_0

    .line 9
    .line 10
    if-nez v0, :cond_0

    .line 11
    .line 12
    iput-boolean v2, p0, Lqt2;->mReturningToStart:Z

    .line 13
    .line 14
    :cond_0
    invoke-virtual {p0}, Landroid/view/View;->isEnabled()Z

    .line 15
    .line 16
    .line 17
    move-result v1

    .line 18
    if-eqz v1, :cond_b

    .line 19
    .line 20
    iget-boolean v1, p0, Lqt2;->mReturningToStart:Z

    .line 21
    .line 22
    if-nez v1, :cond_b

    .line 23
    .line 24
    invoke-virtual {p0}, Lqt2;->canChildScrollUp()Z

    .line 25
    .line 26
    .line 27
    move-result v1

    .line 28
    if-nez v1, :cond_b

    .line 29
    .line 30
    iget-boolean v1, p0, Lqt2;->mRefreshing:Z

    .line 31
    .line 32
    if-nez v1, :cond_b

    .line 33
    .line 34
    iget-boolean v1, p0, Lqt2;->mNestedScrollInProgress:Z

    .line 35
    .line 36
    if-nez v1, :cond_b

    .line 37
    .line 38
    const/4 v1, 0x1

    .line 39
    if-eqz v0, :cond_a

    .line 40
    .line 41
    const/high16 v3, 0x3f000000    # 0.5f

    .line 42
    .line 43
    if-eq v0, v1, :cond_7

    .line 44
    .line 45
    const/4 v4, 0x2

    .line 46
    if-eq v0, v4, :cond_4

    .line 47
    .line 48
    const/4 v3, 0x3

    .line 49
    if-eq v0, v3, :cond_b

    .line 50
    .line 51
    const/4 v3, 0x5

    .line 52
    if-eq v0, v3, :cond_2

    .line 53
    .line 54
    const/4 v3, 0x6

    .line 55
    if-ne v0, v3, :cond_6

    .line 56
    .line 57
    invoke-virtual {p1}, Landroid/view/MotionEvent;->getActionIndex()I

    .line 58
    .line 59
    .line 60
    move-result v0

    .line 61
    invoke-virtual {p1, v0}, Landroid/view/MotionEvent;->getPointerId(I)I

    .line 62
    .line 63
    .line 64
    move-result v3

    .line 65
    iget v4, p0, Lqt2;->mActivePointerId:I

    .line 66
    .line 67
    if-ne v3, v4, :cond_6

    .line 68
    .line 69
    if-nez v0, :cond_1

    .line 70
    .line 71
    move v2, v1

    .line 72
    :cond_1
    invoke-virtual {p1, v2}, Landroid/view/MotionEvent;->getPointerId(I)I

    .line 73
    .line 74
    .line 75
    move-result p1

    .line 76
    iput p1, p0, Lqt2;->mActivePointerId:I

    .line 77
    .line 78
    return v1

    .line 79
    :cond_2
    invoke-virtual {p1}, Landroid/view/MotionEvent;->getActionIndex()I

    .line 80
    .line 81
    .line 82
    move-result v0

    .line 83
    if-gez v0, :cond_3

    .line 84
    .line 85
    sget-object p0, Lqt2;->LOG_TAG:Ljava/lang/String;

    .line 86
    .line 87
    const-string p1, "Got ACTION_POINTER_DOWN event but have an invalid action index."

    .line 88
    .line 89
    invoke-static {p0, p1}, Landroid/util/Log;->e(Ljava/lang/String;Ljava/lang/String;)I

    .line 90
    .line 91
    .line 92
    return v2

    .line 93
    :cond_3
    invoke-virtual {p1, v0}, Landroid/view/MotionEvent;->getPointerId(I)I

    .line 94
    .line 95
    .line 96
    move-result p1

    .line 97
    iput p1, p0, Lqt2;->mActivePointerId:I

    .line 98
    .line 99
    return v1

    .line 100
    :cond_4
    iget v0, p0, Lqt2;->mActivePointerId:I

    .line 101
    .line 102
    invoke-virtual {p1, v0}, Landroid/view/MotionEvent;->findPointerIndex(I)I

    .line 103
    .line 104
    .line 105
    move-result v0

    .line 106
    if-gez v0, :cond_5

    .line 107
    .line 108
    sget-object p0, Lqt2;->LOG_TAG:Ljava/lang/String;

    .line 109
    .line 110
    const-string p1, "Got ACTION_MOVE event but have an invalid active pointer id."

    .line 111
    .line 112
    invoke-static {p0, p1}, Landroid/util/Log;->e(Ljava/lang/String;Ljava/lang/String;)I

    .line 113
    .line 114
    .line 115
    return v2

    .line 116
    :cond_5
    invoke-virtual {p1, v0}, Landroid/view/MotionEvent;->getY(I)F

    .line 117
    .line 118
    .line 119
    move-result p1

    .line 120
    invoke-virtual {p0, p1}, Lqt2;->e(F)V

    .line 121
    .line 122
    .line 123
    iget-boolean v0, p0, Lqt2;->mIsBeingDragged:Z

    .line 124
    .line 125
    if-eqz v0, :cond_6

    .line 126
    .line 127
    iget v0, p0, Lqt2;->mInitialMotionY:F

    .line 128
    .line 129
    sub-float/2addr p1, v0

    .line 130
    mul-float/2addr p1, v3

    .line 131
    const/4 v0, 0x0

    .line 132
    cmpl-float v0, p1, v0

    .line 133
    .line 134
    if-lez v0, :cond_b

    .line 135
    .line 136
    invoke-virtual {p0}, Landroid/view/View;->getParent()Landroid/view/ViewParent;

    .line 137
    .line 138
    .line 139
    move-result-object v0

    .line 140
    invoke-interface {v0, v1}, Landroid/view/ViewParent;->requestDisallowInterceptTouchEvent(Z)V

    .line 141
    .line 142
    .line 143
    invoke-virtual {p0, p1}, Lqt2;->c(F)V

    .line 144
    .line 145
    .line 146
    :cond_6
    return v1

    .line 147
    :cond_7
    iget v0, p0, Lqt2;->mActivePointerId:I

    .line 148
    .line 149
    invoke-virtual {p1, v0}, Landroid/view/MotionEvent;->findPointerIndex(I)I

    .line 150
    .line 151
    .line 152
    move-result v0

    .line 153
    if-gez v0, :cond_8

    .line 154
    .line 155
    sget-object p0, Lqt2;->LOG_TAG:Ljava/lang/String;

    .line 156
    .line 157
    const-string p1, "Got ACTION_UP event but don\'t have an active pointer id."

    .line 158
    .line 159
    invoke-static {p0, p1}, Landroid/util/Log;->e(Ljava/lang/String;Ljava/lang/String;)I

    .line 160
    .line 161
    .line 162
    return v2

    .line 163
    :cond_8
    iget-boolean v1, p0, Lqt2;->mIsBeingDragged:Z

    .line 164
    .line 165
    if-eqz v1, :cond_9

    .line 166
    .line 167
    invoke-virtual {p1, v0}, Landroid/view/MotionEvent;->getY(I)F

    .line 168
    .line 169
    .line 170
    move-result p1

    .line 171
    iget v0, p0, Lqt2;->mInitialMotionY:F

    .line 172
    .line 173
    sub-float/2addr p1, v0

    .line 174
    mul-float/2addr p1, v3

    .line 175
    iput-boolean v2, p0, Lqt2;->mIsBeingDragged:Z

    .line 176
    .line 177
    invoke-virtual {p0, p1}, Lqt2;->b(F)V

    .line 178
    .line 179
    .line 180
    :cond_9
    const/4 p1, -0x1

    .line 181
    iput p1, p0, Lqt2;->mActivePointerId:I

    .line 182
    .line 183
    return v2

    .line 184
    :cond_a
    invoke-virtual {p1, v2}, Landroid/view/MotionEvent;->getPointerId(I)I

    .line 185
    .line 186
    .line 187
    move-result p1

    .line 188
    iput p1, p0, Lqt2;->mActivePointerId:I

    .line 189
    .line 190
    iput-boolean v2, p0, Lqt2;->mIsBeingDragged:Z

    .line 191
    .line 192
    return v1

    .line 193
    :cond_b
    return v2
.end method

.method public reset()V
    .locals 2

    .line 1
    iget-object v0, p0, Lqt2;->mCircleView:La10;

    .line 2
    .line 3
    invoke-virtual {v0}, Landroid/view/View;->clearAnimation()V

    .line 4
    .line 5
    .line 6
    iget-object v0, p0, Lqt2;->mProgress:Le10;

    .line 7
    .line 8
    invoke-virtual {v0}, Le10;->stop()V

    .line 9
    .line 10
    .line 11
    iget-object v0, p0, Lqt2;->mCircleView:La10;

    .line 12
    .line 13
    const/16 v1, 0x8

    .line 14
    .line 15
    invoke-virtual {v0, v1}, Landroid/view/View;->setVisibility(I)V

    .line 16
    .line 17
    .line 18
    const/16 v0, 0xff

    .line 19
    .line 20
    invoke-direct {p0, v0}, Lqt2;->setColorViewAlpha(I)V

    .line 21
    .line 22
    .line 23
    iget-boolean v0, p0, Lqt2;->mScale:Z

    .line 24
    .line 25
    if-eqz v0, :cond_0

    .line 26
    .line 27
    const/4 v0, 0x0

    .line 28
    invoke-virtual {p0, v0}, Lqt2;->setAnimationProgress(F)V

    .line 29
    .line 30
    .line 31
    goto :goto_0

    .line 32
    :cond_0
    iget v0, p0, Lqt2;->mOriginalOffsetTop:I

    .line 33
    .line 34
    iget v1, p0, Lqt2;->mCurrentTargetOffsetTop:I

    .line 35
    .line 36
    sub-int/2addr v0, v1

    .line 37
    invoke-virtual {p0, v0}, Lqt2;->setTargetOffsetTopAndBottom(I)V

    .line 38
    .line 39
    .line 40
    :goto_0
    iget-object v0, p0, Lqt2;->mCircleView:La10;

    .line 41
    .line 42
    invoke-virtual {v0}, Landroid/view/View;->getTop()I

    .line 43
    .line 44
    .line 45
    move-result v0

    .line 46
    iput v0, p0, Lqt2;->mCurrentTargetOffsetTop:I

    .line 47
    .line 48
    return-void
.end method

.method public setAnimationProgress(F)V
    .locals 1

    .line 1
    iget-object v0, p0, Lqt2;->mCircleView:La10;

    .line 2
    .line 3
    invoke-virtual {v0, p1}, Landroid/view/View;->setScaleX(F)V

    .line 4
    .line 5
    .line 6
    iget-object p0, p0, Lqt2;->mCircleView:La10;

    .line 7
    .line 8
    invoke-virtual {p0, p1}, Landroid/view/View;->setScaleY(F)V

    .line 9
    .line 10
    .line 11
    return-void
.end method

.method public varargs setColorScheme([I)V
    .locals 0
    .annotation runtime Ljava/lang/Deprecated;
    .end annotation

    .line 1
    invoke-virtual {p0, p1}, Lqt2;->setColorSchemeResources([I)V

    .line 2
    .line 3
    .line 4
    return-void
.end method

.method public varargs setColorSchemeColors([I)V
    .locals 1

    .line 1
    invoke-virtual {p0}, Lqt2;->a()V

    .line 2
    .line 3
    .line 4
    iget-object p0, p0, Lqt2;->mProgress:Le10;

    .line 5
    .line 6
    iget-object v0, p0, Le10;->W:Ld10;

    .line 7
    .line 8
    iput-object p1, v0, Ld10;->i:[I

    .line 9
    .line 10
    const/4 p1, 0x0

    .line 11
    invoke-virtual {v0, p1}, Ld10;->a(I)V

    .line 12
    .line 13
    .line 14
    invoke-virtual {v0, p1}, Ld10;->a(I)V

    .line 15
    .line 16
    .line 17
    invoke-virtual {p0}, Landroid/graphics/drawable/Drawable;->invalidateSelf()V

    .line 18
    .line 19
    .line 20
    return-void
.end method

.method public varargs setColorSchemeResources([I)V
    .locals 4

    .line 1
    invoke-virtual {p0}, Landroid/view/View;->getContext()Landroid/content/Context;

    .line 2
    .line 3
    .line 4
    move-result-object v0

    .line 5
    array-length v1, p1

    .line 6
    new-array v1, v1, [I

    .line 7
    .line 8
    const/4 v2, 0x0

    .line 9
    :goto_0
    array-length v3, p1

    .line 10
    if-ge v2, v3, :cond_0

    .line 11
    .line 12
    aget v3, p1, v2

    .line 13
    .line 14
    invoke-virtual {v0, v3}, Landroid/content/Context;->getColor(I)I

    .line 15
    .line 16
    .line 17
    move-result v3

    .line 18
    aput v3, v1, v2

    .line 19
    .line 20
    add-int/lit8 v2, v2, 0x1

    .line 21
    .line 22
    goto :goto_0

    .line 23
    :cond_0
    invoke-virtual {p0, v1}, Lqt2;->setColorSchemeColors([I)V

    .line 24
    .line 25
    .line 26
    return-void
.end method

.method public setDistanceToTriggerSync(I)V
    .locals 0

    .line 1
    int-to-float p1, p1

    .line 2
    iput p1, p0, Lqt2;->mTotalDragDistance:F

    .line 3
    .line 4
    return-void
.end method

.method public setEnabled(Z)V
    .locals 0

    .line 1
    invoke-super {p0, p1}, Landroid/view/View;->setEnabled(Z)V

    .line 2
    .line 3
    .line 4
    if-nez p1, :cond_0

    .line 5
    .line 6
    invoke-virtual {p0}, Lqt2;->reset()V

    .line 7
    .line 8
    .line 9
    :cond_0
    return-void
.end method

.method public setLegacyRequestDisallowInterceptTouchEventEnabled(Z)V
    .locals 0
    .annotation runtime Ljava/lang/Deprecated;
    .end annotation

    .line 1
    iput-boolean p1, p0, Lqt2;->mEnableLegacyRequestDisallowInterceptTouch:Z

    .line 2
    .line 3
    return-void
.end method

.method public setNestedScrollingEnabled(Z)V
    .locals 2

    .line 1
    iget-object p0, p0, Lqt2;->mNestedScrollingChildHelper:Ljv1;

    .line 2
    .line 3
    iget-boolean v0, p0, Ljv1;->d:Z

    .line 4
    .line 5
    if-eqz v0, :cond_0

    .line 6
    .line 7
    iget-object v0, p0, Ljv1;->c:Landroid/view/ViewGroup;

    .line 8
    .line 9
    sget-object v1, Lu63;->a:Ljava/util/WeakHashMap;

    .line 10
    .line 11
    invoke-virtual {v0}, Landroid/view/View;->stopNestedScroll()V

    .line 12
    .line 13
    .line 14
    :cond_0
    iput-boolean p1, p0, Ljv1;->d:Z

    .line 15
    .line 16
    return-void
.end method

.method public setOnChildScrollUpCallback(Lnt2;)V
    .locals 0

    .line 1
    return-void
.end method

.method public setOnRefreshListener(Lot2;)V
    .locals 0

    .line 1
    iput-object p1, p0, Lqt2;->mListener:Lot2;

    .line 2
    .line 3
    return-void
.end method

.method public setProgressBackgroundColor(I)V
    .locals 0
    .annotation runtime Ljava/lang/Deprecated;
    .end annotation

    .line 1
    invoke-virtual {p0, p1}, Lqt2;->setProgressBackgroundColorSchemeResource(I)V

    .line 2
    .line 3
    .line 4
    return-void
.end method

.method public setProgressBackgroundColorSchemeColor(I)V
    .locals 0

    .line 1
    iget-object p0, p0, Lqt2;->mCircleView:La10;

    .line 2
    .line 3
    invoke-virtual {p0, p1}, La10;->setBackgroundColor(I)V

    .line 4
    .line 5
    .line 6
    return-void
.end method

.method public setProgressBackgroundColorSchemeResource(I)V
    .locals 1

    .line 1
    invoke-virtual {p0}, Landroid/view/View;->getContext()Landroid/content/Context;

    .line 2
    .line 3
    .line 4
    move-result-object v0

    .line 5
    invoke-virtual {v0, p1}, Landroid/content/Context;->getColor(I)I

    .line 6
    .line 7
    .line 8
    move-result p1

    .line 9
    invoke-virtual {p0, p1}, Lqt2;->setProgressBackgroundColorSchemeColor(I)V

    .line 10
    .line 11
    .line 12
    return-void
.end method

.method public setProgressViewEndTarget(ZI)V
    .locals 0

    .line 1
    iput p2, p0, Lqt2;->mSpinnerOffsetEnd:I

    .line 2
    .line 3
    iput-boolean p1, p0, Lqt2;->mScale:Z

    .line 4
    .line 5
    iget-object p0, p0, Lqt2;->mCircleView:La10;

    .line 6
    .line 7
    invoke-virtual {p0}, Landroid/view/View;->invalidate()V

    .line 8
    .line 9
    .line 10
    return-void
.end method

.method public setProgressViewOffset(ZII)V
    .locals 0

    .line 1
    iput-boolean p1, p0, Lqt2;->mScale:Z

    .line 2
    .line 3
    iput p2, p0, Lqt2;->mOriginalOffsetTop:I

    .line 4
    .line 5
    iput p3, p0, Lqt2;->mSpinnerOffsetEnd:I

    .line 6
    .line 7
    const/4 p1, 0x1

    .line 8
    iput-boolean p1, p0, Lqt2;->mUsingCustomStart:Z

    .line 9
    .line 10
    invoke-virtual {p0}, Lqt2;->reset()V

    .line 11
    .line 12
    .line 13
    const/4 p1, 0x0

    .line 14
    iput-boolean p1, p0, Lqt2;->mRefreshing:Z

    .line 15
    .line 16
    return-void
.end method

.method public setRefreshing(Z)V
    .locals 3

    .line 1
    const/4 v0, 0x0

    .line 2
    if-eqz p1, :cond_2

    .line 3
    .line 4
    iget-boolean v1, p0, Lqt2;->mRefreshing:Z

    .line 5
    .line 6
    if-eq v1, p1, :cond_2

    .line 7
    .line 8
    iput-boolean p1, p0, Lqt2;->mRefreshing:Z

    .line 9
    .line 10
    iget-boolean p1, p0, Lqt2;->mUsingCustomStart:Z

    .line 11
    .line 12
    iget v1, p0, Lqt2;->mSpinnerOffsetEnd:I

    .line 13
    .line 14
    if-nez p1, :cond_0

    .line 15
    .line 16
    iget p1, p0, Lqt2;->mOriginalOffsetTop:I

    .line 17
    .line 18
    add-int/2addr v1, p1

    .line 19
    :cond_0
    iget p1, p0, Lqt2;->mCurrentTargetOffsetTop:I

    .line 20
    .line 21
    sub-int/2addr v1, p1

    .line 22
    invoke-virtual {p0, v1}, Lqt2;->setTargetOffsetTopAndBottom(I)V

    .line 23
    .line 24
    .line 25
    iput-boolean v0, p0, Lqt2;->mNotify:Z

    .line 26
    .line 27
    iget-object p1, p0, Lqt2;->mRefreshListener:Landroid/view/animation/Animation$AnimationListener;

    .line 28
    .line 29
    iget-object v1, p0, Lqt2;->mCircleView:La10;

    .line 30
    .line 31
    invoke-virtual {v1, v0}, Landroid/view/View;->setVisibility(I)V

    .line 32
    .line 33
    .line 34
    iget-object v0, p0, Lqt2;->mProgress:Le10;

    .line 35
    .line 36
    const/16 v1, 0xff

    .line 37
    .line 38
    invoke-virtual {v0, v1}, Le10;->setAlpha(I)V

    .line 39
    .line 40
    .line 41
    new-instance v0, Lmt2;

    .line 42
    .line 43
    const/4 v1, 0x1

    .line 44
    invoke-direct {v0, p0, v1}, Lmt2;-><init>(Lqt2;B)V

    .line 45
    .line 46
    .line 47
    iput-object v0, p0, Lqt2;->mScaleAnimation:Landroid/view/animation/Animation;

    .line 48
    .line 49
    iget v1, p0, Lqt2;->mMediumAnimationDuration:I

    .line 50
    .line 51
    int-to-long v1, v1

    .line 52
    invoke-virtual {v0, v1, v2}, Landroid/view/animation/Animation;->setDuration(J)V

    .line 53
    .line 54
    .line 55
    if-eqz p1, :cond_1

    .line 56
    .line 57
    iget-object v0, p0, Lqt2;->mCircleView:La10;

    .line 58
    .line 59
    iput-object p1, v0, La10;->W:Landroid/view/animation/Animation$AnimationListener;

    .line 60
    .line 61
    :cond_1
    iget-object p1, p0, Lqt2;->mCircleView:La10;

    .line 62
    .line 63
    invoke-virtual {p1}, Landroid/view/View;->clearAnimation()V

    .line 64
    .line 65
    .line 66
    iget-object p1, p0, Lqt2;->mCircleView:La10;

    .line 67
    .line 68
    iget-object p0, p0, Lqt2;->mScaleAnimation:Landroid/view/animation/Animation;

    .line 69
    .line 70
    invoke-virtual {p1, p0}, Landroid/view/View;->startAnimation(Landroid/view/animation/Animation;)V

    .line 71
    .line 72
    .line 73
    return-void

    .line 74
    :cond_2
    invoke-virtual {p0, p1, v0}, Lqt2;->d(ZZ)V

    .line 75
    .line 76
    .line 77
    return-void
.end method

.method public setSize(I)V
    .locals 2

    .line 1
    if-eqz p1, :cond_0

    .line 2
    .line 3
    const/4 v0, 0x1

    .line 4
    if-eq p1, v0, :cond_0

    .line 5
    .line 6
    return-void

    .line 7
    :cond_0
    invoke-virtual {p0}, Landroid/view/View;->getResources()Landroid/content/res/Resources;

    .line 8
    .line 9
    .line 10
    move-result-object v0

    .line 11
    invoke-virtual {v0}, Landroid/content/res/Resources;->getDisplayMetrics()Landroid/util/DisplayMetrics;

    .line 12
    .line 13
    .line 14
    move-result-object v0

    .line 15
    if-nez p1, :cond_1

    .line 16
    .line 17
    const/high16 v1, 0x42600000    # 56.0f

    .line 18
    .line 19
    iget v0, v0, Landroid/util/DisplayMetrics;->density:F

    .line 20
    .line 21
    mul-float/2addr v0, v1

    .line 22
    float-to-int v0, v0

    .line 23
    iput v0, p0, Lqt2;->mCircleDiameter:I

    .line 24
    .line 25
    goto :goto_0

    .line 26
    :cond_1
    const/high16 v1, 0x42200000    # 40.0f

    .line 27
    .line 28
    iget v0, v0, Landroid/util/DisplayMetrics;->density:F

    .line 29
    .line 30
    mul-float/2addr v0, v1

    .line 31
    float-to-int v0, v0

    .line 32
    iput v0, p0, Lqt2;->mCircleDiameter:I

    .line 33
    .line 34
    :goto_0
    iget-object v0, p0, Lqt2;->mCircleView:La10;

    .line 35
    .line 36
    const/4 v1, 0x0

    .line 37
    invoke-virtual {v0, v1}, Landroid/widget/ImageView;->setImageDrawable(Landroid/graphics/drawable/Drawable;)V

    .line 38
    .line 39
    .line 40
    iget-object v0, p0, Lqt2;->mProgress:Le10;

    .line 41
    .line 42
    invoke-virtual {v0, p1}, Le10;->c(I)V

    .line 43
    .line 44
    .line 45
    iget-object p1, p0, Lqt2;->mCircleView:La10;

    .line 46
    .line 47
    iget-object p0, p0, Lqt2;->mProgress:Le10;

    .line 48
    .line 49
    invoke-virtual {p1, p0}, Landroid/widget/ImageView;->setImageDrawable(Landroid/graphics/drawable/Drawable;)V

    .line 50
    .line 51
    .line 52
    return-void
.end method

.method public setSlingshotDistance(I)V
    .locals 0

    .line 1
    iput p1, p0, Lqt2;->mCustomSlingshotDistance:I

    .line 2
    .line 3
    return-void
.end method

.method public setTargetOffsetTopAndBottom(I)V
    .locals 2

    .line 1
    iget-object v0, p0, Lqt2;->mCircleView:La10;

    .line 2
    .line 3
    invoke-virtual {v0}, Landroid/view/View;->bringToFront()V

    .line 4
    .line 5
    .line 6
    iget-object v0, p0, Lqt2;->mCircleView:La10;

    .line 7
    .line 8
    sget-object v1, Lu63;->a:Ljava/util/WeakHashMap;

    .line 9
    .line 10
    invoke-virtual {v0, p1}, Landroid/view/View;->offsetTopAndBottom(I)V

    .line 11
    .line 12
    .line 13
    iget-object p1, p0, Lqt2;->mCircleView:La10;

    .line 14
    .line 15
    invoke-virtual {p1}, Landroid/view/View;->getTop()I

    .line 16
    .line 17
    .line 18
    move-result p1

    .line 19
    iput p1, p0, Lqt2;->mCurrentTargetOffsetTop:I

    .line 20
    .line 21
    return-void
.end method

.method public startNestedScroll(I)Z
    .locals 1

    .line 13
    iget-object p0, p0, Lqt2;->mNestedScrollingChildHelper:Ljv1;

    const/4 v0, 0x0

    .line 14
    invoke-virtual {p0, p1, v0}, Ljv1;->f(II)Z

    move-result p0

    return p0
.end method

.method public startNestedScroll(II)Z
    .locals 0

    .line 1
    if-nez p2, :cond_0

    .line 2
    .line 3
    invoke-virtual {p0, p1}, Lqt2;->startNestedScroll(I)Z

    .line 4
    .line 5
    .line 6
    move-result p0

    .line 7
    if-eqz p0, :cond_0

    .line 8
    .line 9
    const/4 p0, 0x1

    .line 10
    return p0

    .line 11
    :cond_0
    const/4 p0, 0x0

    .line 12
    return p0
.end method

.method public startScaleDownAnimation(Landroid/view/animation/Animation$AnimationListener;)V
    .locals 3

    .line 1
    new-instance v0, Lmt2;

    .line 2
    .line 3
    const/4 v1, 0x2

    .line 4
    invoke-direct {v0, p0, v1}, Lmt2;-><init>(Lqt2;B)V

    .line 5
    .line 6
    .line 7
    iput-object v0, p0, Lqt2;->mScaleDownAnimation:Landroid/view/animation/Animation;

    .line 8
    .line 9
    const-wide/16 v1, 0x96

    .line 10
    .line 11
    invoke-virtual {v0, v1, v2}, Landroid/view/animation/Animation;->setDuration(J)V

    .line 12
    .line 13
    .line 14
    iget-object v0, p0, Lqt2;->mCircleView:La10;

    .line 15
    .line 16
    iput-object p1, v0, La10;->W:Landroid/view/animation/Animation$AnimationListener;

    .line 17
    .line 18
    invoke-virtual {v0}, Landroid/view/View;->clearAnimation()V

    .line 19
    .line 20
    .line 21
    iget-object p1, p0, Lqt2;->mCircleView:La10;

    .line 22
    .line 23
    iget-object p0, p0, Lqt2;->mScaleDownAnimation:Landroid/view/animation/Animation;

    .line 24
    .line 25
    invoke-virtual {p1, p0}, Landroid/view/View;->startAnimation(Landroid/view/animation/Animation;)V

    .line 26
    .line 27
    .line 28
    return-void
.end method

.method public stopNestedScroll()V
    .locals 1

    .line 1
    iget-object p0, p0, Lqt2;->mNestedScrollingChildHelper:Ljv1;

    .line 2
    .line 3
    const/4 v0, 0x0

    .line 4
    invoke-virtual {p0, v0}, Ljv1;->g(I)V

    .line 5
    .line 6
    .line 7
    return-void
.end method

.method public stopNestedScroll(I)V
    .locals 0

    if-nez p1, :cond_0

    .line 8
    invoke-virtual {p0}, Lqt2;->stopNestedScroll()V

    :cond_0
    return-void
.end method
