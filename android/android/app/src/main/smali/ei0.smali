.class public abstract Lei0;
.super Landroid/view/ViewGroup;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# static fields
.field private static final ALLOW_EDGE_LOCK:Z = false

.field static final CAN_HIDE_DESCENDANTS:Z

.field private static final CHILDREN_DISALLOW_INTERCEPT:Z = true

.field private static final DEFAULT_SCRIM_COLOR:I = -0x67000000

.field private static final DRAWER_ELEVATION:I = 0xa

.field static final LAYOUT_ATTRS:[I

.field public static final LOCK_MODE_LOCKED_CLOSED:I = 0x1

.field public static final LOCK_MODE_LOCKED_OPEN:I = 0x2

.field public static final LOCK_MODE_UNDEFINED:I = 0x3

.field public static final LOCK_MODE_UNLOCKED:I = 0x0

.field private static final MIN_DRAWER_MARGIN:I = 0x40

.field private static final MIN_FLING_VELOCITY:I = 0x190

.field private static final PEEK_DELAY:I = 0xa0

.field private static final SET_DRAWER_SHADOW_FROM_ELEVATION:Z

.field public static final STATE_DRAGGING:I = 0x1

.field public static final STATE_IDLE:I = 0x0

.field public static final STATE_SETTLING:I = 0x2

.field private static final TAG:Ljava/lang/String; = "DrawerLayout"

.field private static final THEME_ATTRS:[I

.field private static final TOUCH_SLOP_SENSITIVITY:F = 1.0f


# instance fields
.field private final mChildAccessibilityDelegate:Lzh0;

.field private mChildHitRect:Landroid/graphics/Rect;

.field private mChildInvertedMatrix:Landroid/graphics/Matrix;

.field private mChildrenCanceledTouch:Z

.field private mDisallowInterceptRequested:Z

.field private mDrawStatusBarBackground:Z

.field private mDrawerElevation:F

.field private mDrawerState:I

.field private mFirstLayout:Z

.field private mInLayout:Z

.field private mInitialMotionX:F

.field private mInitialMotionY:F

.field private mLastInsets:Ljava/lang/Object;

.field private final mLeftCallback:Ldi0;

.field private final mLeftDragger:Lx63;

.field private mListener:Lai0;

.field private mListeners:Ljava/util/List;
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "Ljava/util/List<",
            "Lai0;",
            ">;"
        }
    .end annotation
.end field

.field private mLockModeEnd:I

.field private mLockModeLeft:I

.field private mLockModeRight:I

.field private mLockModeStart:I

.field private mMinDrawerMargin:I

.field private final mNonDrawerViews:Ljava/util/ArrayList;
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "Ljava/util/ArrayList<",
            "Landroid/view/View;",
            ">;"
        }
    .end annotation
.end field

.field private final mRightCallback:Ldi0;

.field private final mRightDragger:Lx63;

.field private mScrimColor:I

.field private mScrimOpacity:F

.field private mScrimPaint:Landroid/graphics/Paint;

.field private mShadowEnd:Landroid/graphics/drawable/Drawable;

.field private mShadowLeft:Landroid/graphics/drawable/Drawable;

.field private mShadowLeftResolved:Landroid/graphics/drawable/Drawable;

.field private mShadowRight:Landroid/graphics/drawable/Drawable;

.field private mShadowRightResolved:Landroid/graphics/drawable/Drawable;

.field private mShadowStart:Landroid/graphics/drawable/Drawable;

.field private mStatusBarBackground:Landroid/graphics/drawable/Drawable;

.field private mTitleLeft:Ljava/lang/CharSequence;

.field private mTitleRight:Ljava/lang/CharSequence;


# direct methods
.method static constructor <clinit>()V
    .locals 1

    .line 1
    const v0, 0x1010434

    .line 2
    .line 3
    .line 4
    filled-new-array {v0}, [I

    .line 5
    .line 6
    .line 7
    move-result-object v0

    .line 8
    sput-object v0, Lei0;->THEME_ATTRS:[I

    .line 9
    .line 10
    const v0, 0x10100b3

    .line 11
    .line 12
    .line 13
    filled-new-array {v0}, [I

    .line 14
    .line 15
    .line 16
    move-result-object v0

    .line 17
    sput-object v0, Lei0;->LAYOUT_ATTRS:[I

    .line 18
    .line 19
    const/4 v0, 0x1

    .line 20
    sput-boolean v0, Lei0;->CAN_HIDE_DESCENDANTS:Z

    .line 21
    .line 22
    sput-boolean v0, Lei0;->SET_DRAWER_SHADOW_FROM_ELEVATION:Z

    .line 23
    .line 24
    return-void
.end method

.method public constructor <init>(Lcom/facebook/react/bridge/ReactContext;)V
    .locals 9

    .line 1
    const/4 v0, 0x0

    .line 2
    const/4 v1, 0x0

    .line 3
    invoke-direct {p0, p1, v0, v1}, Landroid/view/ViewGroup;-><init>(Landroid/content/Context;Landroid/util/AttributeSet;I)V

    .line 4
    .line 5
    .line 6
    new-instance v2, Lzh0;

    .line 7
    .line 8
    invoke-direct {v2}, Lt0;-><init>()V

    .line 9
    .line 10
    .line 11
    iput-object v2, p0, Lei0;->mChildAccessibilityDelegate:Lzh0;

    .line 12
    .line 13
    const/high16 v2, -0x67000000

    .line 14
    .line 15
    iput v2, p0, Lei0;->mScrimColor:I

    .line 16
    .line 17
    new-instance v2, Landroid/graphics/Paint;

    .line 18
    .line 19
    invoke-direct {v2}, Landroid/graphics/Paint;-><init>()V

    .line 20
    .line 21
    .line 22
    iput-object v2, p0, Lei0;->mScrimPaint:Landroid/graphics/Paint;

    .line 23
    .line 24
    const/4 v2, 0x1

    .line 25
    iput-boolean v2, p0, Lei0;->mFirstLayout:Z

    .line 26
    .line 27
    const/4 v3, 0x3

    .line 28
    iput v3, p0, Lei0;->mLockModeLeft:I

    .line 29
    .line 30
    iput v3, p0, Lei0;->mLockModeRight:I

    .line 31
    .line 32
    iput v3, p0, Lei0;->mLockModeStart:I

    .line 33
    .line 34
    iput v3, p0, Lei0;->mLockModeEnd:I

    .line 35
    .line 36
    iput-object v0, p0, Lei0;->mShadowStart:Landroid/graphics/drawable/Drawable;

    .line 37
    .line 38
    iput-object v0, p0, Lei0;->mShadowEnd:Landroid/graphics/drawable/Drawable;

    .line 39
    .line 40
    iput-object v0, p0, Lei0;->mShadowLeft:Landroid/graphics/drawable/Drawable;

    .line 41
    .line 42
    iput-object v0, p0, Lei0;->mShadowRight:Landroid/graphics/drawable/Drawable;

    .line 43
    .line 44
    const/high16 v0, 0x40000

    .line 45
    .line 46
    invoke-virtual {p0, v0}, Landroid/view/ViewGroup;->setDescendantFocusability(I)V

    .line 47
    .line 48
    .line 49
    invoke-virtual {p0}, Landroid/view/View;->getResources()Landroid/content/res/Resources;

    .line 50
    .line 51
    .line 52
    move-result-object v0

    .line 53
    invoke-virtual {v0}, Landroid/content/res/Resources;->getDisplayMetrics()Landroid/util/DisplayMetrics;

    .line 54
    .line 55
    .line 56
    move-result-object v0

    .line 57
    iget v0, v0, Landroid/util/DisplayMetrics;->density:F

    .line 58
    .line 59
    const/high16 v4, 0x42800000    # 64.0f

    .line 60
    .line 61
    mul-float/2addr v4, v0

    .line 62
    const/high16 v5, 0x3f000000    # 0.5f

    .line 63
    .line 64
    add-float/2addr v4, v5

    .line 65
    float-to-int v4, v4

    .line 66
    iput v4, p0, Lei0;->mMinDrawerMargin:I

    .line 67
    .line 68
    const/high16 v4, 0x43c80000    # 400.0f

    .line 69
    .line 70
    mul-float/2addr v4, v0

    .line 71
    new-instance v5, Ldi0;

    .line 72
    .line 73
    invoke-direct {v5, p0, v3}, Ldi0;-><init>(Lei0;I)V

    .line 74
    .line 75
    .line 76
    iput-object v5, p0, Lei0;->mLeftCallback:Ldi0;

    .line 77
    .line 78
    new-instance v3, Ldi0;

    .line 79
    .line 80
    const/4 v6, 0x5

    .line 81
    invoke-direct {v3, p0, v6}, Ldi0;-><init>(Lei0;I)V

    .line 82
    .line 83
    .line 84
    iput-object v3, p0, Lei0;->mRightCallback:Ldi0;

    .line 85
    .line 86
    new-instance v6, Lx63;

    .line 87
    .line 88
    invoke-virtual {p0}, Landroid/view/View;->getContext()Landroid/content/Context;

    .line 89
    .line 90
    .line 91
    move-result-object v7

    .line 92
    invoke-direct {v6, v7, p0, v5}, Lx63;-><init>(Landroid/content/Context;Lei0;Ldi0;)V

    .line 93
    .line 94
    .line 95
    iget v7, v6, Lx63;->b:I

    .line 96
    .line 97
    int-to-float v7, v7

    .line 98
    const/high16 v8, 0x3f800000    # 1.0f

    .line 99
    .line 100
    mul-float/2addr v7, v8

    .line 101
    float-to-int v7, v7

    .line 102
    iput v7, v6, Lx63;->b:I

    .line 103
    .line 104
    iput-object v6, p0, Lei0;->mLeftDragger:Lx63;

    .line 105
    .line 106
    iput-byte v2, v6, Lx63;->p:B

    .line 107
    .line 108
    iput v4, v6, Lx63;->n:F

    .line 109
    .line 110
    iput-object v6, v5, Ldi0;->b:Lx63;

    .line 111
    .line 112
    new-instance v5, Lx63;

    .line 113
    .line 114
    invoke-virtual {p0}, Landroid/view/View;->getContext()Landroid/content/Context;

    .line 115
    .line 116
    .line 117
    move-result-object v6

    .line 118
    invoke-direct {v5, v6, p0, v3}, Lx63;-><init>(Landroid/content/Context;Lei0;Ldi0;)V

    .line 119
    .line 120
    .line 121
    iget v6, v5, Lx63;->b:I

    .line 122
    .line 123
    int-to-float v6, v6

    .line 124
    mul-float/2addr v8, v6

    .line 125
    float-to-int v6, v8

    .line 126
    iput v6, v5, Lx63;->b:I

    .line 127
    .line 128
    iput-object v5, p0, Lei0;->mRightDragger:Lx63;

    .line 129
    .line 130
    const/4 v6, 0x2

    .line 131
    iput-byte v6, v5, Lx63;->p:B

    .line 132
    .line 133
    iput v4, v5, Lx63;->n:F

    .line 134
    .line 135
    iput-object v5, v3, Ldi0;->b:Lx63;

    .line 136
    .line 137
    invoke-virtual {p0, v2}, Landroid/view/View;->setFocusableInTouchMode(Z)V

    .line 138
    .line 139
    .line 140
    sget-object v3, Lu63;->a:Ljava/util/WeakHashMap;

    .line 141
    .line 142
    invoke-virtual {p0, v2}, Landroid/view/View;->setImportantForAccessibility(I)V

    .line 143
    .line 144
    .line 145
    new-instance v2, Lyh0;

    .line 146
    .line 147
    invoke-direct {v2, p0}, Lyh0;-><init>(Lei0;)V

    .line 148
    .line 149
    .line 150
    invoke-static {p0, v2}, Lu63;->m(Landroid/view/View;Lt0;)V

    .line 151
    .line 152
    .line 153
    invoke-virtual {p0, v1}, Landroid/view/ViewGroup;->setMotionEventSplittingEnabled(Z)V

    .line 154
    .line 155
    .line 156
    invoke-virtual {p0}, Landroid/view/View;->getFitsSystemWindows()Z

    .line 157
    .line 158
    .line 159
    move-result v2

    .line 160
    if-eqz v2, :cond_0

    .line 161
    .line 162
    new-instance v2, Lxh0;

    .line 163
    .line 164
    invoke-direct {v2}, Ljava/lang/Object;-><init>()V

    .line 165
    .line 166
    .line 167
    invoke-virtual {p0, v2}, Landroid/view/View;->setOnApplyWindowInsetsListener(Landroid/view/View$OnApplyWindowInsetsListener;)V

    .line 168
    .line 169
    .line 170
    const/16 v2, 0x500

    .line 171
    .line 172
    invoke-virtual {p0, v2}, Landroid/view/View;->setSystemUiVisibility(I)V

    .line 173
    .line 174
    .line 175
    sget-object v2, Lei0;->THEME_ATTRS:[I

    .line 176
    .line 177
    invoke-virtual {p1, v2}, Landroid/content/Context;->obtainStyledAttributes([I)Landroid/content/res/TypedArray;

    .line 178
    .line 179
    .line 180
    move-result-object p1

    .line 181
    :try_start_0
    invoke-virtual {p1, v1}, Landroid/content/res/TypedArray;->getDrawable(I)Landroid/graphics/drawable/Drawable;

    .line 182
    .line 183
    .line 184
    move-result-object v1

    .line 185
    iput-object v1, p0, Lei0;->mStatusBarBackground:Landroid/graphics/drawable/Drawable;
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    .line 186
    .line 187
    invoke-virtual {p1}, Landroid/content/res/TypedArray;->recycle()V

    .line 188
    .line 189
    .line 190
    goto :goto_0

    .line 191
    :catchall_0
    move-exception p0

    .line 192
    invoke-virtual {p1}, Landroid/content/res/TypedArray;->recycle()V

    .line 193
    .line 194
    .line 195
    throw p0

    .line 196
    :cond_0
    :goto_0
    const/high16 p1, 0x41200000    # 10.0f

    .line 197
    .line 198
    mul-float/2addr v0, p1

    .line 199
    iput v0, p0, Lei0;->mDrawerElevation:F

    .line 200
    .line 201
    new-instance p1, Ljava/util/ArrayList;

    .line 202
    .line 203
    invoke-direct {p1}, Ljava/util/ArrayList;-><init>()V

    .line 204
    .line 205
    .line 206
    iput-object p1, p0, Lei0;->mNonDrawerViews:Ljava/util/ArrayList;

    .line 207
    .line 208
    return-void
.end method

.method public static a(Landroid/graphics/drawable/Drawable;I)V
    .locals 1

    .line 1
    if-eqz p0, :cond_0

    .line 2
    .line 3
    invoke-virtual {p0}, Landroid/graphics/drawable/Drawable;->isAutoMirrored()Z

    .line 4
    .line 5
    .line 6
    move-result v0

    .line 7
    if-eqz v0, :cond_0

    .line 8
    .line 9
    invoke-virtual {p0, p1}, Landroid/graphics/drawable/Drawable;->setLayoutDirection(I)Z

    .line 10
    .line 11
    .line 12
    :cond_0
    return-void
.end method

.method public static gravityToString(I)Ljava/lang/String;
    .locals 2

    .line 1
    and-int/lit8 v0, p0, 0x3

    .line 2
    .line 3
    const/4 v1, 0x3

    .line 4
    if-ne v0, v1, :cond_0

    .line 5
    .line 6
    const-string p0, "LEFT"

    .line 7
    .line 8
    return-object p0

    .line 9
    :cond_0
    and-int/lit8 v0, p0, 0x5

    .line 10
    .line 11
    const/4 v1, 0x5

    .line 12
    if-ne v0, v1, :cond_1

    .line 13
    .line 14
    const-string p0, "RIGHT"

    .line 15
    .line 16
    return-object p0

    .line 17
    :cond_1
    invoke-static {p0}, Ljava/lang/Integer;->toHexString(I)Ljava/lang/String;

    .line 18
    .line 19
    .line 20
    move-result-object p0

    .line 21
    return-object p0
.end method

.method public static includeChildForAccessibility(Landroid/view/View;)Z
    .locals 2

    .line 1
    sget-object v0, Lu63;->a:Ljava/util/WeakHashMap;

    .line 2
    .line 3
    invoke-virtual {p0}, Landroid/view/View;->getImportantForAccessibility()I

    .line 4
    .line 5
    .line 6
    move-result v0

    .line 7
    const/4 v1, 0x4

    .line 8
    if-eq v0, v1, :cond_0

    .line 9
    .line 10
    invoke-virtual {p0}, Landroid/view/View;->getImportantForAccessibility()I

    .line 11
    .line 12
    .line 13
    move-result p0

    .line 14
    const/4 v0, 0x2

    .line 15
    if-eq p0, v0, :cond_0

    .line 16
    .line 17
    const/4 p0, 0x1

    .line 18
    return p0

    .line 19
    :cond_0
    const/4 p0, 0x0

    .line 20
    return p0
.end method


# virtual methods
.method public addDrawerListener(Lai0;)V
    .locals 1

    .line 1
    if-nez p1, :cond_0

    .line 2
    .line 3
    return-void

    .line 4
    :cond_0
    iget-object v0, p0, Lei0;->mListeners:Ljava/util/List;

    .line 5
    .line 6
    if-nez v0, :cond_1

    .line 7
    .line 8
    new-instance v0, Ljava/util/ArrayList;

    .line 9
    .line 10
    invoke-direct {v0}, Ljava/util/ArrayList;-><init>()V

    .line 11
    .line 12
    .line 13
    iput-object v0, p0, Lei0;->mListeners:Ljava/util/List;

    .line 14
    .line 15
    :cond_1
    iget-object p0, p0, Lei0;->mListeners:Ljava/util/List;

    .line 16
    .line 17
    invoke-interface {p0, p1}, Ljava/util/List;->add(Ljava/lang/Object;)Z

    .line 18
    .line 19
    .line 20
    return-void
.end method

.method public addFocusables(Ljava/util/ArrayList;II)V
    .locals 6
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "(",
            "Ljava/util/ArrayList<",
            "Landroid/view/View;",
            ">;II)V"
        }
    .end annotation

    .line 1
    invoke-virtual {p0}, Landroid/view/ViewGroup;->getDescendantFocusability()I

    .line 2
    .line 3
    .line 4
    move-result v0

    .line 5
    const/high16 v1, 0x60000

    .line 6
    .line 7
    if-ne v0, v1, :cond_0

    .line 8
    .line 9
    return-void

    .line 10
    :cond_0
    invoke-virtual {p0}, Landroid/view/ViewGroup;->getChildCount()I

    .line 11
    .line 12
    .line 13
    move-result v0

    .line 14
    const/4 v1, 0x0

    .line 15
    move v2, v1

    .line 16
    move v3, v2

    .line 17
    :goto_0
    if-ge v2, v0, :cond_3

    .line 18
    .line 19
    invoke-virtual {p0, v2}, Landroid/view/ViewGroup;->getChildAt(I)Landroid/view/View;

    .line 20
    .line 21
    .line 22
    move-result-object v4

    .line 23
    invoke-virtual {p0, v4}, Lei0;->isDrawerView(Landroid/view/View;)Z

    .line 24
    .line 25
    .line 26
    move-result v5

    .line 27
    if-eqz v5, :cond_1

    .line 28
    .line 29
    invoke-virtual {p0, v4}, Lei0;->isDrawerOpen(Landroid/view/View;)Z

    .line 30
    .line 31
    .line 32
    move-result v5

    .line 33
    if-eqz v5, :cond_2

    .line 34
    .line 35
    invoke-virtual {v4, p1, p2, p3}, Landroid/view/View;->addFocusables(Ljava/util/ArrayList;II)V

    .line 36
    .line 37
    .line 38
    const/4 v3, 0x1

    .line 39
    goto :goto_1

    .line 40
    :cond_1
    iget-object v5, p0, Lei0;->mNonDrawerViews:Ljava/util/ArrayList;

    .line 41
    .line 42
    invoke-virtual {v5, v4}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z

    .line 43
    .line 44
    .line 45
    :cond_2
    :goto_1
    add-int/lit8 v2, v2, 0x1

    .line 46
    .line 47
    goto :goto_0

    .line 48
    :cond_3
    if-nez v3, :cond_5

    .line 49
    .line 50
    iget-object v0, p0, Lei0;->mNonDrawerViews:Ljava/util/ArrayList;

    .line 51
    .line 52
    invoke-virtual {v0}, Ljava/util/ArrayList;->size()I

    .line 53
    .line 54
    .line 55
    move-result v0

    .line 56
    :goto_2
    if-ge v1, v0, :cond_5

    .line 57
    .line 58
    iget-object v2, p0, Lei0;->mNonDrawerViews:Ljava/util/ArrayList;

    .line 59
    .line 60
    invoke-virtual {v2, v1}, Ljava/util/ArrayList;->get(I)Ljava/lang/Object;

    .line 61
    .line 62
    .line 63
    move-result-object v2

    .line 64
    check-cast v2, Landroid/view/View;

    .line 65
    .line 66
    invoke-virtual {v2}, Landroid/view/View;->getVisibility()I

    .line 67
    .line 68
    .line 69
    move-result v3

    .line 70
    if-nez v3, :cond_4

    .line 71
    .line 72
    invoke-virtual {v2, p1, p2, p3}, Landroid/view/View;->addFocusables(Ljava/util/ArrayList;II)V

    .line 73
    .line 74
    .line 75
    :cond_4
    add-int/lit8 v1, v1, 0x1

    .line 76
    .line 77
    goto :goto_2

    .line 78
    :cond_5
    iget-object p0, p0, Lei0;->mNonDrawerViews:Ljava/util/ArrayList;

    .line 79
    .line 80
    invoke-virtual {p0}, Ljava/util/ArrayList;->clear()V

    .line 81
    .line 82
    .line 83
    return-void
.end method

.method public addView(Landroid/view/View;ILandroid/view/ViewGroup$LayoutParams;)V
    .locals 0

    .line 1
    invoke-super {p0, p1, p2, p3}, Landroid/view/ViewGroup;->addView(Landroid/view/View;ILandroid/view/ViewGroup$LayoutParams;)V

    .line 2
    .line 3
    .line 4
    invoke-virtual {p0}, Lei0;->findOpenDrawer()Landroid/view/View;

    .line 5
    .line 6
    .line 7
    move-result-object p2

    .line 8
    if-nez p2, :cond_0

    .line 9
    .line 10
    invoke-virtual {p0, p1}, Lei0;->isDrawerView(Landroid/view/View;)Z

    .line 11
    .line 12
    .line 13
    move-result p2

    .line 14
    if-nez p2, :cond_0

    .line 15
    .line 16
    sget-object p2, Lu63;->a:Ljava/util/WeakHashMap;

    .line 17
    .line 18
    const/4 p2, 0x1

    .line 19
    invoke-virtual {p1, p2}, Landroid/view/View;->setImportantForAccessibility(I)V

    .line 20
    .line 21
    .line 22
    goto :goto_0

    .line 23
    :cond_0
    sget-object p2, Lu63;->a:Ljava/util/WeakHashMap;

    .line 24
    .line 25
    const/4 p2, 0x4

    .line 26
    invoke-virtual {p1, p2}, Landroid/view/View;->setImportantForAccessibility(I)V

    .line 27
    .line 28
    .line 29
    :goto_0
    sget-boolean p2, Lei0;->CAN_HIDE_DESCENDANTS:Z

    .line 30
    .line 31
    if-nez p2, :cond_1

    .line 32
    .line 33
    iget-object p0, p0, Lei0;->mChildAccessibilityDelegate:Lzh0;

    .line 34
    .line 35
    invoke-static {p1, p0}, Lu63;->m(Landroid/view/View;Lt0;)V

    .line 36
    .line 37
    .line 38
    :cond_1
    return-void
.end method

.method public final b()V
    .locals 2

    .line 1
    sget-boolean v0, Lei0;->SET_DRAWER_SHADOW_FROM_ELEVATION:Z

    .line 2
    .line 3
    if-eqz v0, :cond_0

    .line 4
    .line 5
    return-void

    .line 6
    :cond_0
    sget-object v0, Lu63;->a:Ljava/util/WeakHashMap;

    .line 7
    .line 8
    invoke-virtual {p0}, Landroid/view/View;->getLayoutDirection()I

    .line 9
    .line 10
    .line 11
    move-result v0

    .line 12
    if-nez v0, :cond_1

    .line 13
    .line 14
    iget-object v1, p0, Lei0;->mShadowStart:Landroid/graphics/drawable/Drawable;

    .line 15
    .line 16
    if-eqz v1, :cond_2

    .line 17
    .line 18
    invoke-static {v1, v0}, Lei0;->a(Landroid/graphics/drawable/Drawable;I)V

    .line 19
    .line 20
    .line 21
    iget-object v0, p0, Lei0;->mShadowStart:Landroid/graphics/drawable/Drawable;

    .line 22
    .line 23
    goto :goto_0

    .line 24
    :cond_1
    iget-object v1, p0, Lei0;->mShadowEnd:Landroid/graphics/drawable/Drawable;

    .line 25
    .line 26
    if-eqz v1, :cond_2

    .line 27
    .line 28
    invoke-static {v1, v0}, Lei0;->a(Landroid/graphics/drawable/Drawable;I)V

    .line 29
    .line 30
    .line 31
    iget-object v0, p0, Lei0;->mShadowEnd:Landroid/graphics/drawable/Drawable;

    .line 32
    .line 33
    goto :goto_0

    .line 34
    :cond_2
    iget-object v0, p0, Lei0;->mShadowLeft:Landroid/graphics/drawable/Drawable;

    .line 35
    .line 36
    :goto_0
    iput-object v0, p0, Lei0;->mShadowLeftResolved:Landroid/graphics/drawable/Drawable;

    .line 37
    .line 38
    invoke-virtual {p0}, Landroid/view/View;->getLayoutDirection()I

    .line 39
    .line 40
    .line 41
    move-result v0

    .line 42
    if-nez v0, :cond_3

    .line 43
    .line 44
    iget-object v1, p0, Lei0;->mShadowEnd:Landroid/graphics/drawable/Drawable;

    .line 45
    .line 46
    if-eqz v1, :cond_4

    .line 47
    .line 48
    invoke-static {v1, v0}, Lei0;->a(Landroid/graphics/drawable/Drawable;I)V

    .line 49
    .line 50
    .line 51
    iget-object v0, p0, Lei0;->mShadowEnd:Landroid/graphics/drawable/Drawable;

    .line 52
    .line 53
    goto :goto_1

    .line 54
    :cond_3
    iget-object v1, p0, Lei0;->mShadowStart:Landroid/graphics/drawable/Drawable;

    .line 55
    .line 56
    if-eqz v1, :cond_4

    .line 57
    .line 58
    invoke-static {v1, v0}, Lei0;->a(Landroid/graphics/drawable/Drawable;I)V

    .line 59
    .line 60
    .line 61
    iget-object v0, p0, Lei0;->mShadowStart:Landroid/graphics/drawable/Drawable;

    .line 62
    .line 63
    goto :goto_1

    .line 64
    :cond_4
    iget-object v0, p0, Lei0;->mShadowRight:Landroid/graphics/drawable/Drawable;

    .line 65
    .line 66
    :goto_1
    iput-object v0, p0, Lei0;->mShadowRightResolved:Landroid/graphics/drawable/Drawable;

    .line 67
    .line 68
    return-void
.end method

.method public final c(Landroid/view/View;Z)V
    .locals 4

    .line 1
    invoke-virtual {p0}, Landroid/view/ViewGroup;->getChildCount()I

    .line 2
    .line 3
    .line 4
    move-result v0

    .line 5
    const/4 v1, 0x0

    .line 6
    :goto_0
    if-ge v1, v0, :cond_3

    .line 7
    .line 8
    invoke-virtual {p0, v1}, Landroid/view/ViewGroup;->getChildAt(I)Landroid/view/View;

    .line 9
    .line 10
    .line 11
    move-result-object v2

    .line 12
    if-nez p2, :cond_0

    .line 13
    .line 14
    invoke-virtual {p0, v2}, Lei0;->isDrawerView(Landroid/view/View;)Z

    .line 15
    .line 16
    .line 17
    move-result v3

    .line 18
    if-eqz v3, :cond_1

    .line 19
    .line 20
    goto :goto_1

    .line 21
    :cond_0
    if-ne v2, p1, :cond_2

    .line 22
    .line 23
    :cond_1
    sget-object v3, Lu63;->a:Ljava/util/WeakHashMap;

    .line 24
    .line 25
    const/4 v3, 0x1

    .line 26
    invoke-virtual {v2, v3}, Landroid/view/View;->setImportantForAccessibility(I)V

    .line 27
    .line 28
    .line 29
    goto :goto_2

    .line 30
    :cond_2
    :goto_1
    sget-object v3, Lu63;->a:Ljava/util/WeakHashMap;

    .line 31
    .line 32
    const/4 v3, 0x4

    .line 33
    invoke-virtual {v2, v3}, Landroid/view/View;->setImportantForAccessibility(I)V

    .line 34
    .line 35
    .line 36
    :goto_2
    add-int/lit8 v1, v1, 0x1

    .line 37
    .line 38
    goto :goto_0

    .line 39
    :cond_3
    return-void
.end method

.method public cancelChildViewTouch()V
    .locals 9

    .line 1
    iget-boolean v0, p0, Lei0;->mChildrenCanceledTouch:Z

    .line 2
    .line 3
    if-nez v0, :cond_1

    .line 4
    .line 5
    invoke-static {}, Landroid/os/SystemClock;->uptimeMillis()J

    .line 6
    .line 7
    .line 8
    move-result-wide v1

    .line 9
    const/4 v7, 0x0

    .line 10
    const/4 v8, 0x0

    .line 11
    const/4 v5, 0x3

    .line 12
    const/4 v6, 0x0

    .line 13
    move-wide v3, v1

    .line 14
    invoke-static/range {v1 .. v8}, Landroid/view/MotionEvent;->obtain(JJIFFI)Landroid/view/MotionEvent;

    .line 15
    .line 16
    .line 17
    move-result-object v0

    .line 18
    invoke-virtual {p0}, Landroid/view/ViewGroup;->getChildCount()I

    .line 19
    .line 20
    .line 21
    move-result v1

    .line 22
    const/4 v2, 0x0

    .line 23
    :goto_0
    if-ge v2, v1, :cond_0

    .line 24
    .line 25
    invoke-virtual {p0, v2}, Landroid/view/ViewGroup;->getChildAt(I)Landroid/view/View;

    .line 26
    .line 27
    .line 28
    move-result-object v3

    .line 29
    invoke-virtual {v3, v0}, Landroid/view/View;->dispatchTouchEvent(Landroid/view/MotionEvent;)Z

    .line 30
    .line 31
    .line 32
    add-int/lit8 v2, v2, 0x1

    .line 33
    .line 34
    goto :goto_0

    .line 35
    :cond_0
    invoke-virtual {v0}, Landroid/view/MotionEvent;->recycle()V

    .line 36
    .line 37
    .line 38
    const/4 v0, 0x1

    .line 39
    iput-boolean v0, p0, Lei0;->mChildrenCanceledTouch:Z

    .line 40
    .line 41
    :cond_1
    return-void
.end method

.method public checkDrawerViewAbsoluteGravity(Landroid/view/View;I)Z
    .locals 0

    .line 1
    invoke-virtual {p0, p1}, Lei0;->getDrawerViewAbsoluteGravity(Landroid/view/View;)I

    .line 2
    .line 3
    .line 4
    move-result p0

    .line 5
    and-int/2addr p0, p2

    .line 6
    if-ne p0, p2, :cond_0

    .line 7
    .line 8
    const/4 p0, 0x1

    .line 9
    return p0

    .line 10
    :cond_0
    const/4 p0, 0x0

    .line 11
    return p0
.end method

.method public checkLayoutParams(Landroid/view/ViewGroup$LayoutParams;)Z
    .locals 1

    .line 1
    instance-of v0, p1, Lbi0;

    .line 2
    .line 3
    if-eqz v0, :cond_0

    .line 4
    .line 5
    invoke-super {p0, p1}, Landroid/view/ViewGroup;->checkLayoutParams(Landroid/view/ViewGroup$LayoutParams;)Z

    .line 6
    .line 7
    .line 8
    move-result p0

    .line 9
    if-eqz p0, :cond_0

    .line 10
    .line 11
    const/4 p0, 0x1

    .line 12
    return p0

    .line 13
    :cond_0
    const/4 p0, 0x0

    .line 14
    return p0
.end method

.method public closeDrawer(I)V
    .locals 1

    const/4 v0, 0x1

    .line 92
    invoke-virtual {p0, p1, v0}, Lei0;->closeDrawer(IZ)V

    return-void
.end method

.method public closeDrawer(IZ)V
    .locals 1

    .line 93
    invoke-virtual {p0, p1}, Lei0;->findDrawerWithGravity(I)Landroid/view/View;

    move-result-object v0

    if-eqz v0, :cond_0

    .line 94
    invoke-virtual {p0, v0, p2}, Lei0;->closeDrawer(Landroid/view/View;Z)V

    return-void

    .line 95
    :cond_0
    const-string p0, "No drawer view found with gravity "

    .line 96
    invoke-static {p1}, Lei0;->gravityToString(I)Ljava/lang/String;

    move-result-object p1

    invoke-static {p1, p0}, Lkk;->g(Ljava/lang/Object;Ljava/lang/String;)V

    return-void
.end method

.method public closeDrawer(Landroid/view/View;)V
    .locals 1

    const/4 v0, 0x1

    .line 91
    invoke-virtual {p0, p1, v0}, Lei0;->closeDrawer(Landroid/view/View;Z)V

    return-void
.end method

.method public closeDrawer(Landroid/view/View;Z)V
    .locals 4

    .line 1
    invoke-virtual {p0, p1}, Lei0;->isDrawerView(Landroid/view/View;)Z

    .line 2
    .line 3
    .line 4
    move-result v0

    .line 5
    if-eqz v0, :cond_3

    .line 6
    .line 7
    invoke-virtual {p1}, Landroid/view/View;->getLayoutParams()Landroid/view/ViewGroup$LayoutParams;

    .line 8
    .line 9
    .line 10
    move-result-object v0

    .line 11
    check-cast v0, Lbi0;

    .line 12
    .line 13
    iget-boolean v1, p0, Lei0;->mFirstLayout:Z

    .line 14
    .line 15
    const/4 v2, 0x0

    .line 16
    const/4 v3, 0x0

    .line 17
    if-eqz v1, :cond_0

    .line 18
    .line 19
    iput v3, v0, Lbi0;->b:F

    .line 20
    .line 21
    iput v2, v0, Lbi0;->d:I

    .line 22
    .line 23
    goto :goto_0

    .line 24
    :cond_0
    const/4 v1, 0x4

    .line 25
    if-eqz p2, :cond_2

    .line 26
    .line 27
    iget p2, v0, Lbi0;->d:I

    .line 28
    .line 29
    or-int/2addr p2, v1

    .line 30
    iput p2, v0, Lbi0;->d:I

    .line 31
    .line 32
    const/4 p2, 0x3

    .line 33
    invoke-virtual {p0, p1, p2}, Lei0;->checkDrawerViewAbsoluteGravity(Landroid/view/View;I)Z

    .line 34
    .line 35
    .line 36
    move-result p2

    .line 37
    if-eqz p2, :cond_1

    .line 38
    .line 39
    iget-object p2, p0, Lei0;->mLeftDragger:Lx63;

    .line 40
    .line 41
    invoke-virtual {p1}, Landroid/view/View;->getWidth()I

    .line 42
    .line 43
    .line 44
    move-result v0

    .line 45
    neg-int v0, v0

    .line 46
    invoke-virtual {p1}, Landroid/view/View;->getTop()I

    .line 47
    .line 48
    .line 49
    move-result v1

    .line 50
    invoke-virtual {p2, p1, v0, v1}, Lx63;->s(Landroid/view/View;II)Z

    .line 51
    .line 52
    .line 53
    goto :goto_0

    .line 54
    :cond_1
    iget-object p2, p0, Lei0;->mRightDragger:Lx63;

    .line 55
    .line 56
    invoke-virtual {p0}, Landroid/view/View;->getWidth()I

    .line 57
    .line 58
    .line 59
    move-result v0

    .line 60
    invoke-virtual {p1}, Landroid/view/View;->getTop()I

    .line 61
    .line 62
    .line 63
    move-result v1

    .line 64
    invoke-virtual {p2, p1, v0, v1}, Lx63;->s(Landroid/view/View;II)Z

    .line 65
    .line 66
    .line 67
    goto :goto_0

    .line 68
    :cond_2
    invoke-virtual {p0, p1, v3}, Lei0;->moveDrawerToOffset(Landroid/view/View;F)V

    .line 69
    .line 70
    .line 71
    iget p2, v0, Lbi0;->a:I

    .line 72
    .line 73
    invoke-virtual {p0, p2, v2, p1}, Lei0;->updateDrawerState(IILandroid/view/View;)V

    .line 74
    .line 75
    .line 76
    invoke-virtual {p1, v1}, Landroid/view/View;->setVisibility(I)V

    .line 77
    .line 78
    .line 79
    :goto_0
    invoke-virtual {p0}, Landroid/view/View;->invalidate()V

    .line 80
    .line 81
    .line 82
    return-void

    .line 83
    :cond_3
    const-string p0, "View "

    .line 84
    .line 85
    const-string p2, " is not a sliding drawer"

    .line 86
    .line 87
    invoke-static {p1, p2, p0}, Lp42;->n(Ljava/lang/Object;Ljava/lang/Object;Ljava/lang/String;)V

    .line 88
    .line 89
    .line 90
    return-void
.end method

.method public closeDrawers()V
    .locals 1

    const/4 v0, 0x0

    .line 100
    invoke-virtual {p0, v0}, Lei0;->closeDrawers(Z)V

    return-void
.end method

.method public closeDrawers(Z)V
    .locals 9

    .line 1
    invoke-virtual {p0}, Landroid/view/ViewGroup;->getChildCount()I

    .line 2
    .line 3
    .line 4
    move-result v0

    .line 5
    const/4 v1, 0x0

    .line 6
    move v2, v1

    .line 7
    move v3, v2

    .line 8
    :goto_0
    if-ge v2, v0, :cond_3

    .line 9
    .line 10
    invoke-virtual {p0, v2}, Landroid/view/ViewGroup;->getChildAt(I)Landroid/view/View;

    .line 11
    .line 12
    .line 13
    move-result-object v4

    .line 14
    invoke-virtual {v4}, Landroid/view/View;->getLayoutParams()Landroid/view/ViewGroup$LayoutParams;

    .line 15
    .line 16
    .line 17
    move-result-object v5

    .line 18
    check-cast v5, Lbi0;

    .line 19
    .line 20
    invoke-virtual {p0, v4}, Lei0;->isDrawerView(Landroid/view/View;)Z

    .line 21
    .line 22
    .line 23
    move-result v6

    .line 24
    if-eqz v6, :cond_2

    .line 25
    .line 26
    if-eqz p1, :cond_0

    .line 27
    .line 28
    iget-boolean v6, v5, Lbi0;->c:Z

    .line 29
    .line 30
    if-eqz v6, :cond_2

    .line 31
    .line 32
    :cond_0
    invoke-virtual {v4}, Landroid/view/View;->getWidth()I

    .line 33
    .line 34
    .line 35
    move-result v6

    .line 36
    const/4 v7, 0x3

    .line 37
    invoke-virtual {p0, v4, v7}, Lei0;->checkDrawerViewAbsoluteGravity(Landroid/view/View;I)Z

    .line 38
    .line 39
    .line 40
    move-result v7

    .line 41
    if-eqz v7, :cond_1

    .line 42
    .line 43
    iget-object v7, p0, Lei0;->mLeftDragger:Lx63;

    .line 44
    .line 45
    neg-int v6, v6

    .line 46
    invoke-virtual {v4}, Landroid/view/View;->getTop()I

    .line 47
    .line 48
    .line 49
    move-result v8

    .line 50
    invoke-virtual {v7, v4, v6, v8}, Lx63;->s(Landroid/view/View;II)Z

    .line 51
    .line 52
    .line 53
    move-result v4

    .line 54
    :goto_1
    or-int/2addr v3, v4

    .line 55
    goto :goto_2

    .line 56
    :cond_1
    iget-object v6, p0, Lei0;->mRightDragger:Lx63;

    .line 57
    .line 58
    invoke-virtual {p0}, Landroid/view/View;->getWidth()I

    .line 59
    .line 60
    .line 61
    move-result v7

    .line 62
    invoke-virtual {v4}, Landroid/view/View;->getTop()I

    .line 63
    .line 64
    .line 65
    move-result v8

    .line 66
    invoke-virtual {v6, v4, v7, v8}, Lx63;->s(Landroid/view/View;II)Z

    .line 67
    .line 68
    .line 69
    move-result v4

    .line 70
    goto :goto_1

    .line 71
    :goto_2
    iput-boolean v1, v5, Lbi0;->c:Z

    .line 72
    .line 73
    :cond_2
    add-int/lit8 v2, v2, 0x1

    .line 74
    .line 75
    goto :goto_0

    .line 76
    :cond_3
    iget-object p1, p0, Lei0;->mLeftCallback:Ldi0;

    .line 77
    .line 78
    iget-object v0, p1, Ldi0;->d:Lei0;

    .line 79
    .line 80
    iget-object p1, p1, Ldi0;->c:Ln4;

    .line 81
    .line 82
    invoke-virtual {v0, p1}, Landroid/view/View;->removeCallbacks(Ljava/lang/Runnable;)Z

    .line 83
    .line 84
    .line 85
    iget-object p1, p0, Lei0;->mRightCallback:Ldi0;

    .line 86
    .line 87
    iget-object v0, p1, Ldi0;->d:Lei0;

    .line 88
    .line 89
    iget-object p1, p1, Ldi0;->c:Ln4;

    .line 90
    .line 91
    invoke-virtual {v0, p1}, Landroid/view/View;->removeCallbacks(Ljava/lang/Runnable;)Z

    .line 92
    .line 93
    .line 94
    if-eqz v3, :cond_4

    .line 95
    .line 96
    invoke-virtual {p0}, Landroid/view/View;->invalidate()V

    .line 97
    .line 98
    .line 99
    :cond_4
    return-void
.end method

.method public computeScroll()V
    .locals 4

    .line 1
    invoke-virtual {p0}, Landroid/view/ViewGroup;->getChildCount()I

    .line 2
    .line 3
    .line 4
    move-result v0

    .line 5
    const/4 v1, 0x0

    .line 6
    const/4 v2, 0x0

    .line 7
    :goto_0
    if-ge v2, v0, :cond_0

    .line 8
    .line 9
    invoke-virtual {p0, v2}, Landroid/view/ViewGroup;->getChildAt(I)Landroid/view/View;

    .line 10
    .line 11
    .line 12
    move-result-object v3

    .line 13
    invoke-virtual {v3}, Landroid/view/View;->getLayoutParams()Landroid/view/ViewGroup$LayoutParams;

    .line 14
    .line 15
    .line 16
    move-result-object v3

    .line 17
    check-cast v3, Lbi0;

    .line 18
    .line 19
    iget v3, v3, Lbi0;->b:F

    .line 20
    .line 21
    invoke-static {v1, v3}, Ljava/lang/Math;->max(FF)F

    .line 22
    .line 23
    .line 24
    move-result v1

    .line 25
    add-int/lit8 v2, v2, 0x1

    .line 26
    .line 27
    goto :goto_0

    .line 28
    :cond_0
    iput v1, p0, Lei0;->mScrimOpacity:F

    .line 29
    .line 30
    iget-object v0, p0, Lei0;->mLeftDragger:Lx63;

    .line 31
    .line 32
    invoke-virtual {v0}, Lx63;->g()Z

    .line 33
    .line 34
    .line 35
    move-result v0

    .line 36
    iget-object v1, p0, Lei0;->mRightDragger:Lx63;

    .line 37
    .line 38
    invoke-virtual {v1}, Lx63;->g()Z

    .line 39
    .line 40
    .line 41
    move-result v1

    .line 42
    if-nez v0, :cond_1

    .line 43
    .line 44
    if-nez v1, :cond_1

    .line 45
    .line 46
    return-void

    .line 47
    :cond_1
    sget-object v0, Lu63;->a:Ljava/util/WeakHashMap;

    .line 48
    .line 49
    invoke-virtual {p0}, Landroid/view/View;->postInvalidateOnAnimation()V

    .line 50
    .line 51
    .line 52
    return-void
.end method

.method public dispatchGenericMotionEvent(Landroid/view/MotionEvent;)Z
    .locals 8

    .line 1
    invoke-virtual {p1}, Landroid/view/MotionEvent;->getSource()I

    .line 2
    .line 3
    .line 4
    move-result v0

    .line 5
    and-int/lit8 v0, v0, 0x2

    .line 6
    .line 7
    if-eqz v0, :cond_6

    .line 8
    .line 9
    invoke-virtual {p1}, Landroid/view/MotionEvent;->getAction()I

    .line 10
    .line 11
    .line 12
    move-result v0

    .line 13
    const/16 v1, 0xa

    .line 14
    .line 15
    if-eq v0, v1, :cond_6

    .line 16
    .line 17
    iget v0, p0, Lei0;->mScrimOpacity:F

    .line 18
    .line 19
    const/4 v1, 0x0

    .line 20
    cmpg-float v0, v0, v1

    .line 21
    .line 22
    if-lez v0, :cond_6

    .line 23
    .line 24
    invoke-virtual {p0}, Landroid/view/ViewGroup;->getChildCount()I

    .line 25
    .line 26
    .line 27
    move-result v0

    .line 28
    if-eqz v0, :cond_5

    .line 29
    .line 30
    invoke-virtual {p1}, Landroid/view/MotionEvent;->getX()F

    .line 31
    .line 32
    .line 33
    move-result v1

    .line 34
    invoke-virtual {p1}, Landroid/view/MotionEvent;->getY()F

    .line 35
    .line 36
    .line 37
    move-result v2

    .line 38
    const/4 v3, 0x1

    .line 39
    sub-int/2addr v0, v3

    .line 40
    :goto_0
    if-ltz v0, :cond_5

    .line 41
    .line 42
    invoke-virtual {p0, v0}, Landroid/view/ViewGroup;->getChildAt(I)Landroid/view/View;

    .line 43
    .line 44
    .line 45
    move-result-object v4

    .line 46
    iget-object v5, p0, Lei0;->mChildHitRect:Landroid/graphics/Rect;

    .line 47
    .line 48
    if-nez v5, :cond_0

    .line 49
    .line 50
    new-instance v5, Landroid/graphics/Rect;

    .line 51
    .line 52
    invoke-direct {v5}, Landroid/graphics/Rect;-><init>()V

    .line 53
    .line 54
    .line 55
    iput-object v5, p0, Lei0;->mChildHitRect:Landroid/graphics/Rect;

    .line 56
    .line 57
    :cond_0
    invoke-virtual {v4, v5}, Landroid/view/View;->getHitRect(Landroid/graphics/Rect;)V

    .line 58
    .line 59
    .line 60
    iget-object v5, p0, Lei0;->mChildHitRect:Landroid/graphics/Rect;

    .line 61
    .line 62
    float-to-int v6, v1

    .line 63
    float-to-int v7, v2

    .line 64
    invoke-virtual {v5, v6, v7}, Landroid/graphics/Rect;->contains(II)Z

    .line 65
    .line 66
    .line 67
    move-result v5

    .line 68
    if-eqz v5, :cond_4

    .line 69
    .line 70
    invoke-virtual {p0, v4}, Lei0;->isContentView(Landroid/view/View;)Z

    .line 71
    .line 72
    .line 73
    move-result v5

    .line 74
    if-nez v5, :cond_4

    .line 75
    .line 76
    invoke-virtual {v4}, Landroid/view/View;->getMatrix()Landroid/graphics/Matrix;

    .line 77
    .line 78
    .line 79
    move-result-object v5

    .line 80
    invoke-virtual {v5}, Landroid/graphics/Matrix;->isIdentity()Z

    .line 81
    .line 82
    .line 83
    move-result v5

    .line 84
    if-nez v5, :cond_3

    .line 85
    .line 86
    invoke-virtual {p0}, Landroid/view/View;->getScrollX()I

    .line 87
    .line 88
    .line 89
    move-result v5

    .line 90
    invoke-virtual {v4}, Landroid/view/View;->getLeft()I

    .line 91
    .line 92
    .line 93
    move-result v6

    .line 94
    sub-int/2addr v5, v6

    .line 95
    int-to-float v5, v5

    .line 96
    invoke-virtual {p0}, Landroid/view/View;->getScrollY()I

    .line 97
    .line 98
    .line 99
    move-result v6

    .line 100
    invoke-virtual {v4}, Landroid/view/View;->getTop()I

    .line 101
    .line 102
    .line 103
    move-result v7

    .line 104
    sub-int/2addr v6, v7

    .line 105
    int-to-float v6, v6

    .line 106
    invoke-static {p1}, Landroid/view/MotionEvent;->obtain(Landroid/view/MotionEvent;)Landroid/view/MotionEvent;

    .line 107
    .line 108
    .line 109
    move-result-object v7

    .line 110
    invoke-virtual {v7, v5, v6}, Landroid/view/MotionEvent;->offsetLocation(FF)V

    .line 111
    .line 112
    .line 113
    invoke-virtual {v4}, Landroid/view/View;->getMatrix()Landroid/graphics/Matrix;

    .line 114
    .line 115
    .line 116
    move-result-object v5

    .line 117
    invoke-virtual {v5}, Landroid/graphics/Matrix;->isIdentity()Z

    .line 118
    .line 119
    .line 120
    move-result v6

    .line 121
    if-nez v6, :cond_2

    .line 122
    .line 123
    iget-object v6, p0, Lei0;->mChildInvertedMatrix:Landroid/graphics/Matrix;

    .line 124
    .line 125
    if-nez v6, :cond_1

    .line 126
    .line 127
    new-instance v6, Landroid/graphics/Matrix;

    .line 128
    .line 129
    invoke-direct {v6}, Landroid/graphics/Matrix;-><init>()V

    .line 130
    .line 131
    .line 132
    iput-object v6, p0, Lei0;->mChildInvertedMatrix:Landroid/graphics/Matrix;

    .line 133
    .line 134
    :cond_1
    invoke-virtual {v5, v6}, Landroid/graphics/Matrix;->invert(Landroid/graphics/Matrix;)Z

    .line 135
    .line 136
    .line 137
    iget-object v5, p0, Lei0;->mChildInvertedMatrix:Landroid/graphics/Matrix;

    .line 138
    .line 139
    invoke-virtual {v7, v5}, Landroid/view/MotionEvent;->transform(Landroid/graphics/Matrix;)V

    .line 140
    .line 141
    .line 142
    :cond_2
    invoke-virtual {v4, v7}, Landroid/view/View;->dispatchGenericMotionEvent(Landroid/view/MotionEvent;)Z

    .line 143
    .line 144
    .line 145
    move-result v4

    .line 146
    invoke-virtual {v7}, Landroid/view/MotionEvent;->recycle()V

    .line 147
    .line 148
    .line 149
    goto :goto_1

    .line 150
    :cond_3
    invoke-virtual {p0}, Landroid/view/View;->getScrollX()I

    .line 151
    .line 152
    .line 153
    move-result v5

    .line 154
    invoke-virtual {v4}, Landroid/view/View;->getLeft()I

    .line 155
    .line 156
    .line 157
    move-result v6

    .line 158
    sub-int/2addr v5, v6

    .line 159
    int-to-float v5, v5

    .line 160
    invoke-virtual {p0}, Landroid/view/View;->getScrollY()I

    .line 161
    .line 162
    .line 163
    move-result v6

    .line 164
    invoke-virtual {v4}, Landroid/view/View;->getTop()I

    .line 165
    .line 166
    .line 167
    move-result v7

    .line 168
    sub-int/2addr v6, v7

    .line 169
    int-to-float v6, v6

    .line 170
    invoke-virtual {p1, v5, v6}, Landroid/view/MotionEvent;->offsetLocation(FF)V

    .line 171
    .line 172
    .line 173
    invoke-virtual {v4, p1}, Landroid/view/View;->dispatchGenericMotionEvent(Landroid/view/MotionEvent;)Z

    .line 174
    .line 175
    .line 176
    move-result v4

    .line 177
    neg-float v5, v5

    .line 178
    neg-float v6, v6

    .line 179
    invoke-virtual {p1, v5, v6}, Landroid/view/MotionEvent;->offsetLocation(FF)V

    .line 180
    .line 181
    .line 182
    :goto_1
    if-eqz v4, :cond_4

    .line 183
    .line 184
    return v3

    .line 185
    :cond_4
    add-int/lit8 v0, v0, -0x1

    .line 186
    .line 187
    goto/16 :goto_0

    .line 188
    .line 189
    :cond_5
    const/4 p0, 0x0

    .line 190
    return p0

    .line 191
    :cond_6
    invoke-super {p0, p1}, Landroid/view/View;->dispatchGenericMotionEvent(Landroid/view/MotionEvent;)Z

    .line 192
    .line 193
    .line 194
    move-result p0

    .line 195
    return p0
.end method

.method public dispatchOnDrawerClosed(Landroid/view/View;)V
    .locals 3

    .line 1
    invoke-virtual {p1}, Landroid/view/View;->getLayoutParams()Landroid/view/ViewGroup$LayoutParams;

    .line 2
    .line 3
    .line 4
    move-result-object v0

    .line 5
    check-cast v0, Lbi0;

    .line 6
    .line 7
    iget v1, v0, Lbi0;->d:I

    .line 8
    .line 9
    const/4 v2, 0x1

    .line 10
    and-int/2addr v1, v2

    .line 11
    if-ne v1, v2, :cond_1

    .line 12
    .line 13
    const/4 v1, 0x0

    .line 14
    iput v1, v0, Lbi0;->d:I

    .line 15
    .line 16
    iget-object v0, p0, Lei0;->mListeners:Ljava/util/List;

    .line 17
    .line 18
    if-eqz v0, :cond_0

    .line 19
    .line 20
    invoke-interface {v0}, Ljava/util/List;->size()I

    .line 21
    .line 22
    .line 23
    move-result v0

    .line 24
    sub-int/2addr v0, v2

    .line 25
    :goto_0
    if-ltz v0, :cond_0

    .line 26
    .line 27
    iget-object v2, p0, Lei0;->mListeners:Ljava/util/List;

    .line 28
    .line 29
    invoke-interface {v2, v0}, Ljava/util/List;->get(I)Ljava/lang/Object;

    .line 30
    .line 31
    .line 32
    move-result-object v2

    .line 33
    check-cast v2, Lai0;

    .line 34
    .line 35
    invoke-interface {v2, p1}, Lai0;->onDrawerClosed(Landroid/view/View;)V

    .line 36
    .line 37
    .line 38
    add-int/lit8 v0, v0, -0x1

    .line 39
    .line 40
    goto :goto_0

    .line 41
    :cond_0
    invoke-virtual {p0, p1, v1}, Lei0;->c(Landroid/view/View;Z)V

    .line 42
    .line 43
    .line 44
    invoke-virtual {p0}, Landroid/view/View;->hasWindowFocus()Z

    .line 45
    .line 46
    .line 47
    move-result p1

    .line 48
    if-eqz p1, :cond_1

    .line 49
    .line 50
    invoke-virtual {p0}, Landroid/view/View;->getRootView()Landroid/view/View;

    .line 51
    .line 52
    .line 53
    move-result-object p0

    .line 54
    if-eqz p0, :cond_1

    .line 55
    .line 56
    const/16 p1, 0x20

    .line 57
    .line 58
    invoke-virtual {p0, p1}, Landroid/view/View;->sendAccessibilityEvent(I)V

    .line 59
    .line 60
    .line 61
    :cond_1
    return-void
.end method

.method public dispatchOnDrawerOpened(Landroid/view/View;)V
    .locals 3

    .line 1
    invoke-virtual {p1}, Landroid/view/View;->getLayoutParams()Landroid/view/ViewGroup$LayoutParams;

    .line 2
    .line 3
    .line 4
    move-result-object v0

    .line 5
    check-cast v0, Lbi0;

    .line 6
    .line 7
    iget v1, v0, Lbi0;->d:I

    .line 8
    .line 9
    const/4 v2, 0x1

    .line 10
    and-int/2addr v1, v2

    .line 11
    if-nez v1, :cond_1

    .line 12
    .line 13
    iput v2, v0, Lbi0;->d:I

    .line 14
    .line 15
    iget-object v0, p0, Lei0;->mListeners:Ljava/util/List;

    .line 16
    .line 17
    if-eqz v0, :cond_0

    .line 18
    .line 19
    invoke-interface {v0}, Ljava/util/List;->size()I

    .line 20
    .line 21
    .line 22
    move-result v0

    .line 23
    sub-int/2addr v0, v2

    .line 24
    :goto_0
    if-ltz v0, :cond_0

    .line 25
    .line 26
    iget-object v1, p0, Lei0;->mListeners:Ljava/util/List;

    .line 27
    .line 28
    invoke-interface {v1, v0}, Ljava/util/List;->get(I)Ljava/lang/Object;

    .line 29
    .line 30
    .line 31
    move-result-object v1

    .line 32
    check-cast v1, Lai0;

    .line 33
    .line 34
    invoke-interface {v1, p1}, Lai0;->onDrawerOpened(Landroid/view/View;)V

    .line 35
    .line 36
    .line 37
    add-int/lit8 v0, v0, -0x1

    .line 38
    .line 39
    goto :goto_0

    .line 40
    :cond_0
    invoke-virtual {p0, p1, v2}, Lei0;->c(Landroid/view/View;Z)V

    .line 41
    .line 42
    .line 43
    invoke-virtual {p0}, Landroid/view/View;->hasWindowFocus()Z

    .line 44
    .line 45
    .line 46
    move-result p1

    .line 47
    if-eqz p1, :cond_1

    .line 48
    .line 49
    const/16 p1, 0x20

    .line 50
    .line 51
    invoke-virtual {p0, p1}, Landroid/view/View;->sendAccessibilityEvent(I)V

    .line 52
    .line 53
    .line 54
    :cond_1
    return-void
.end method

.method public dispatchOnDrawerSlide(Landroid/view/View;F)V
    .locals 2

    .line 1
    iget-object v0, p0, Lei0;->mListeners:Ljava/util/List;

    .line 2
    .line 3
    if-eqz v0, :cond_0

    .line 4
    .line 5
    invoke-interface {v0}, Ljava/util/List;->size()I

    .line 6
    .line 7
    .line 8
    move-result v0

    .line 9
    add-int/lit8 v0, v0, -0x1

    .line 10
    .line 11
    :goto_0
    if-ltz v0, :cond_0

    .line 12
    .line 13
    iget-object v1, p0, Lei0;->mListeners:Ljava/util/List;

    .line 14
    .line 15
    invoke-interface {v1, v0}, Ljava/util/List;->get(I)Ljava/lang/Object;

    .line 16
    .line 17
    .line 18
    move-result-object v1

    .line 19
    check-cast v1, Lai0;

    .line 20
    .line 21
    invoke-interface {v1, p1, p2}, Lai0;->onDrawerSlide(Landroid/view/View;F)V

    .line 22
    .line 23
    .line 24
    add-int/lit8 v0, v0, -0x1

    .line 25
    .line 26
    goto :goto_0

    .line 27
    :cond_0
    return-void
.end method

.method public drawChild(Landroid/graphics/Canvas;Landroid/view/View;J)Z
    .locals 14

    .line 1
    move-object/from16 v1, p2

    .line 2
    .line 3
    invoke-virtual {p0}, Landroid/view/View;->getHeight()I

    .line 4
    .line 5
    .line 6
    move-result v2

    .line 7
    invoke-virtual {p0, v1}, Lei0;->isContentView(Landroid/view/View;)Z

    .line 8
    .line 9
    .line 10
    move-result v3

    .line 11
    invoke-virtual {p0}, Landroid/view/View;->getWidth()I

    .line 12
    .line 13
    .line 14
    move-result v4

    .line 15
    invoke-virtual {p1}, Landroid/graphics/Canvas;->save()I

    .line 16
    .line 17
    .line 18
    move-result v5

    .line 19
    const/4 v6, 0x3

    .line 20
    const/4 v7, 0x0

    .line 21
    if-eqz v3, :cond_3

    .line 22
    .line 23
    invoke-virtual {p0}, Landroid/view/ViewGroup;->getChildCount()I

    .line 24
    .line 25
    .line 26
    move-result v8

    .line 27
    move v9, v7

    .line 28
    move v10, v9

    .line 29
    :goto_0
    if-ge v9, v8, :cond_2

    .line 30
    .line 31
    invoke-virtual {p0, v9}, Landroid/view/ViewGroup;->getChildAt(I)Landroid/view/View;

    .line 32
    .line 33
    .line 34
    move-result-object v11

    .line 35
    if-eq v11, v1, :cond_1

    .line 36
    .line 37
    invoke-virtual {v11}, Landroid/view/View;->getVisibility()I

    .line 38
    .line 39
    .line 40
    move-result v12

    .line 41
    if-nez v12, :cond_1

    .line 42
    .line 43
    invoke-virtual {v11}, Landroid/view/View;->getBackground()Landroid/graphics/drawable/Drawable;

    .line 44
    .line 45
    .line 46
    move-result-object v12

    .line 47
    if-eqz v12, :cond_1

    .line 48
    .line 49
    invoke-virtual {v12}, Landroid/graphics/drawable/Drawable;->getOpacity()I

    .line 50
    .line 51
    .line 52
    move-result v12

    .line 53
    const/4 v13, -0x1

    .line 54
    if-ne v12, v13, :cond_1

    .line 55
    .line 56
    invoke-virtual {p0, v11}, Lei0;->isDrawerView(Landroid/view/View;)Z

    .line 57
    .line 58
    .line 59
    move-result v12

    .line 60
    if-eqz v12, :cond_1

    .line 61
    .line 62
    invoke-virtual {v11}, Landroid/view/View;->getHeight()I

    .line 63
    .line 64
    .line 65
    move-result v12

    .line 66
    if-lt v12, v2, :cond_1

    .line 67
    .line 68
    invoke-virtual {p0, v11, v6}, Lei0;->checkDrawerViewAbsoluteGravity(Landroid/view/View;I)Z

    .line 69
    .line 70
    .line 71
    move-result v12

    .line 72
    if-eqz v12, :cond_0

    .line 73
    .line 74
    invoke-virtual {v11}, Landroid/view/View;->getRight()I

    .line 75
    .line 76
    .line 77
    move-result v11

    .line 78
    if-le v11, v10, :cond_1

    .line 79
    .line 80
    move v10, v11

    .line 81
    goto :goto_1

    .line 82
    :cond_0
    invoke-virtual {v11}, Landroid/view/View;->getLeft()I

    .line 83
    .line 84
    .line 85
    move-result v11

    .line 86
    if-ge v11, v4, :cond_1

    .line 87
    .line 88
    move v4, v11

    .line 89
    :cond_1
    :goto_1
    add-int/lit8 v9, v9, 0x1

    .line 90
    .line 91
    goto :goto_0

    .line 92
    :cond_2
    invoke-virtual {p0}, Landroid/view/View;->getHeight()I

    .line 93
    .line 94
    .line 95
    move-result v2

    .line 96
    invoke-virtual {p1, v10, v7, v4, v2}, Landroid/graphics/Canvas;->clipRect(IIII)Z

    .line 97
    .line 98
    .line 99
    move v7, v10

    .line 100
    :cond_3
    invoke-super/range {p0 .. p4}, Landroid/view/ViewGroup;->drawChild(Landroid/graphics/Canvas;Landroid/view/View;J)Z

    .line 101
    .line 102
    .line 103
    move-result v8

    .line 104
    invoke-virtual {p1, v5}, Landroid/graphics/Canvas;->restoreToCount(I)V

    .line 105
    .line 106
    .line 107
    iget v2, p0, Lei0;->mScrimOpacity:F

    .line 108
    .line 109
    const/4 v5, 0x0

    .line 110
    cmpl-float v9, v2, v5

    .line 111
    .line 112
    if-lez v9, :cond_4

    .line 113
    .line 114
    if-eqz v3, :cond_4

    .line 115
    .line 116
    iget v1, p0, Lei0;->mScrimColor:I

    .line 117
    .line 118
    const/high16 v3, -0x1000000

    .line 119
    .line 120
    and-int/2addr v3, v1

    .line 121
    ushr-int/lit8 v3, v3, 0x18

    .line 122
    .line 123
    int-to-float v3, v3

    .line 124
    mul-float/2addr v3, v2

    .line 125
    float-to-int v2, v3

    .line 126
    shl-int/lit8 v2, v2, 0x18

    .line 127
    .line 128
    const v3, 0xffffff

    .line 129
    .line 130
    .line 131
    and-int/2addr v1, v3

    .line 132
    or-int/2addr v2, v1

    .line 133
    iget-object v1, p0, Lei0;->mScrimPaint:Landroid/graphics/Paint;

    .line 134
    .line 135
    invoke-virtual {v1, v2}, Landroid/graphics/Paint;->setColor(I)V

    .line 136
    .line 137
    .line 138
    int-to-float v1, v7

    .line 139
    int-to-float v3, v4

    .line 140
    invoke-virtual {p0}, Landroid/view/View;->getHeight()I

    .line 141
    .line 142
    .line 143
    move-result v2

    .line 144
    int-to-float v4, v2

    .line 145
    iget-object v5, p0, Lei0;->mScrimPaint:Landroid/graphics/Paint;

    .line 146
    .line 147
    const/4 v2, 0x0

    .line 148
    move-object v0, p1

    .line 149
    invoke-virtual/range {v0 .. v5}, Landroid/graphics/Canvas;->drawRect(FFFFLandroid/graphics/Paint;)V

    .line 150
    .line 151
    .line 152
    return v8

    .line 153
    :cond_4
    iget-object v2, p0, Lei0;->mShadowLeftResolved:Landroid/graphics/drawable/Drawable;

    .line 154
    .line 155
    const/high16 v3, 0x437f0000    # 255.0f

    .line 156
    .line 157
    const/high16 v4, 0x3f800000    # 1.0f

    .line 158
    .line 159
    if-eqz v2, :cond_5

    .line 160
    .line 161
    invoke-virtual {p0, v1, v6}, Lei0;->checkDrawerViewAbsoluteGravity(Landroid/view/View;I)Z

    .line 162
    .line 163
    .line 164
    move-result v2

    .line 165
    if-eqz v2, :cond_5

    .line 166
    .line 167
    iget-object v2, p0, Lei0;->mShadowLeftResolved:Landroid/graphics/drawable/Drawable;

    .line 168
    .line 169
    invoke-virtual {v2}, Landroid/graphics/drawable/Drawable;->getIntrinsicWidth()I

    .line 170
    .line 171
    .line 172
    move-result v2

    .line 173
    invoke-virtual {v1}, Landroid/view/View;->getRight()I

    .line 174
    .line 175
    .line 176
    move-result v6

    .line 177
    iget-object v7, p0, Lei0;->mLeftDragger:Lx63;

    .line 178
    .line 179
    iget v7, v7, Lx63;->o:I

    .line 180
    .line 181
    int-to-float v9, v6

    .line 182
    int-to-float v7, v7

    .line 183
    div-float/2addr v9, v7

    .line 184
    invoke-static {v9, v4}, Ljava/lang/Math;->min(FF)F

    .line 185
    .line 186
    .line 187
    move-result v4

    .line 188
    invoke-static {v5, v4}, Ljava/lang/Math;->max(FF)F

    .line 189
    .line 190
    .line 191
    move-result v4

    .line 192
    iget-object v5, p0, Lei0;->mShadowLeftResolved:Landroid/graphics/drawable/Drawable;

    .line 193
    .line 194
    invoke-virtual {v1}, Landroid/view/View;->getTop()I

    .line 195
    .line 196
    .line 197
    move-result v7

    .line 198
    add-int/2addr v2, v6

    .line 199
    invoke-virtual {v1}, Landroid/view/View;->getBottom()I

    .line 200
    .line 201
    .line 202
    move-result v1

    .line 203
    invoke-virtual {v5, v6, v7, v2, v1}, Landroid/graphics/drawable/Drawable;->setBounds(IIII)V

    .line 204
    .line 205
    .line 206
    iget-object v1, p0, Lei0;->mShadowLeftResolved:Landroid/graphics/drawable/Drawable;

    .line 207
    .line 208
    mul-float/2addr v4, v3

    .line 209
    float-to-int v2, v4

    .line 210
    invoke-virtual {v1, v2}, Landroid/graphics/drawable/Drawable;->setAlpha(I)V

    .line 211
    .line 212
    .line 213
    iget-object p0, p0, Lei0;->mShadowLeftResolved:Landroid/graphics/drawable/Drawable;

    .line 214
    .line 215
    invoke-virtual {p0, p1}, Landroid/graphics/drawable/Drawable;->draw(Landroid/graphics/Canvas;)V

    .line 216
    .line 217
    .line 218
    return v8

    .line 219
    :cond_5
    iget-object v2, p0, Lei0;->mShadowRightResolved:Landroid/graphics/drawable/Drawable;

    .line 220
    .line 221
    if-eqz v2, :cond_6

    .line 222
    .line 223
    const/4 v2, 0x5

    .line 224
    invoke-virtual {p0, v1, v2}, Lei0;->checkDrawerViewAbsoluteGravity(Landroid/view/View;I)Z

    .line 225
    .line 226
    .line 227
    move-result v2

    .line 228
    if-eqz v2, :cond_6

    .line 229
    .line 230
    iget-object v2, p0, Lei0;->mShadowRightResolved:Landroid/graphics/drawable/Drawable;

    .line 231
    .line 232
    invoke-virtual {v2}, Landroid/graphics/drawable/Drawable;->getIntrinsicWidth()I

    .line 233
    .line 234
    .line 235
    move-result v2

    .line 236
    invoke-virtual {v1}, Landroid/view/View;->getLeft()I

    .line 237
    .line 238
    .line 239
    move-result v6

    .line 240
    invoke-virtual {p0}, Landroid/view/View;->getWidth()I

    .line 241
    .line 242
    .line 243
    move-result v7

    .line 244
    sub-int/2addr v7, v6

    .line 245
    iget-object v9, p0, Lei0;->mRightDragger:Lx63;

    .line 246
    .line 247
    iget v9, v9, Lx63;->o:I

    .line 248
    .line 249
    int-to-float v7, v7

    .line 250
    int-to-float v9, v9

    .line 251
    div-float/2addr v7, v9

    .line 252
    invoke-static {v7, v4}, Ljava/lang/Math;->min(FF)F

    .line 253
    .line 254
    .line 255
    move-result v4

    .line 256
    invoke-static {v5, v4}, Ljava/lang/Math;->max(FF)F

    .line 257
    .line 258
    .line 259
    move-result v4

    .line 260
    iget-object v5, p0, Lei0;->mShadowRightResolved:Landroid/graphics/drawable/Drawable;

    .line 261
    .line 262
    sub-int v2, v6, v2

    .line 263
    .line 264
    invoke-virtual {v1}, Landroid/view/View;->getTop()I

    .line 265
    .line 266
    .line 267
    move-result v7

    .line 268
    invoke-virtual {v1}, Landroid/view/View;->getBottom()I

    .line 269
    .line 270
    .line 271
    move-result v1

    .line 272
    invoke-virtual {v5, v2, v7, v6, v1}, Landroid/graphics/drawable/Drawable;->setBounds(IIII)V

    .line 273
    .line 274
    .line 275
    iget-object v1, p0, Lei0;->mShadowRightResolved:Landroid/graphics/drawable/Drawable;

    .line 276
    .line 277
    mul-float/2addr v4, v3

    .line 278
    float-to-int v2, v4

    .line 279
    invoke-virtual {v1, v2}, Landroid/graphics/drawable/Drawable;->setAlpha(I)V

    .line 280
    .line 281
    .line 282
    iget-object p0, p0, Lei0;->mShadowRightResolved:Landroid/graphics/drawable/Drawable;

    .line 283
    .line 284
    invoke-virtual {p0, p1}, Landroid/graphics/drawable/Drawable;->draw(Landroid/graphics/Canvas;)V

    .line 285
    .line 286
    .line 287
    :cond_6
    return v8
.end method

.method public findDrawerWithGravity(I)Landroid/view/View;
    .locals 4

    .line 1
    sget-object v0, Lu63;->a:Ljava/util/WeakHashMap;

    .line 2
    .line 3
    invoke-virtual {p0}, Landroid/view/View;->getLayoutDirection()I

    .line 4
    .line 5
    .line 6
    move-result v0

    .line 7
    invoke-static {p1, v0}, Landroid/view/Gravity;->getAbsoluteGravity(II)I

    .line 8
    .line 9
    .line 10
    move-result p1

    .line 11
    and-int/lit8 p1, p1, 0x7

    .line 12
    .line 13
    invoke-virtual {p0}, Landroid/view/ViewGroup;->getChildCount()I

    .line 14
    .line 15
    .line 16
    move-result v0

    .line 17
    const/4 v1, 0x0

    .line 18
    :goto_0
    if-ge v1, v0, :cond_1

    .line 19
    .line 20
    invoke-virtual {p0, v1}, Landroid/view/ViewGroup;->getChildAt(I)Landroid/view/View;

    .line 21
    .line 22
    .line 23
    move-result-object v2

    .line 24
    invoke-virtual {p0, v2}, Lei0;->getDrawerViewAbsoluteGravity(Landroid/view/View;)I

    .line 25
    .line 26
    .line 27
    move-result v3

    .line 28
    and-int/lit8 v3, v3, 0x7

    .line 29
    .line 30
    if-ne v3, p1, :cond_0

    .line 31
    .line 32
    return-object v2

    .line 33
    :cond_0
    add-int/lit8 v1, v1, 0x1

    .line 34
    .line 35
    goto :goto_0

    .line 36
    :cond_1
    const/4 p0, 0x0

    .line 37
    return-object p0
.end method

.method public findOpenDrawer()Landroid/view/View;
    .locals 5

    .line 1
    invoke-virtual {p0}, Landroid/view/ViewGroup;->getChildCount()I

    .line 2
    .line 3
    .line 4
    move-result v0

    .line 5
    const/4 v1, 0x0

    .line 6
    :goto_0
    if-ge v1, v0, :cond_1

    .line 7
    .line 8
    invoke-virtual {p0, v1}, Landroid/view/ViewGroup;->getChildAt(I)Landroid/view/View;

    .line 9
    .line 10
    .line 11
    move-result-object v2

    .line 12
    invoke-virtual {v2}, Landroid/view/View;->getLayoutParams()Landroid/view/ViewGroup$LayoutParams;

    .line 13
    .line 14
    .line 15
    move-result-object v3

    .line 16
    check-cast v3, Lbi0;

    .line 17
    .line 18
    iget v3, v3, Lbi0;->d:I

    .line 19
    .line 20
    const/4 v4, 0x1

    .line 21
    and-int/2addr v3, v4

    .line 22
    if-ne v3, v4, :cond_0

    .line 23
    .line 24
    return-object v2

    .line 25
    :cond_0
    add-int/lit8 v1, v1, 0x1

    .line 26
    .line 27
    goto :goto_0

    .line 28
    :cond_1
    const/4 p0, 0x0

    .line 29
    return-object p0
.end method

.method public findVisibleDrawer()Landroid/view/View;
    .locals 4

    .line 1
    invoke-virtual {p0}, Landroid/view/ViewGroup;->getChildCount()I

    .line 2
    .line 3
    .line 4
    move-result v0

    .line 5
    const/4 v1, 0x0

    .line 6
    :goto_0
    if-ge v1, v0, :cond_1

    .line 7
    .line 8
    invoke-virtual {p0, v1}, Landroid/view/ViewGroup;->getChildAt(I)Landroid/view/View;

    .line 9
    .line 10
    .line 11
    move-result-object v2

    .line 12
    invoke-virtual {p0, v2}, Lei0;->isDrawerView(Landroid/view/View;)Z

    .line 13
    .line 14
    .line 15
    move-result v3

    .line 16
    if-eqz v3, :cond_0

    .line 17
    .line 18
    invoke-virtual {p0, v2}, Lei0;->isDrawerVisible(Landroid/view/View;)Z

    .line 19
    .line 20
    .line 21
    move-result v3

    .line 22
    if-eqz v3, :cond_0

    .line 23
    .line 24
    return-object v2

    .line 25
    :cond_0
    add-int/lit8 v1, v1, 0x1

    .line 26
    .line 27
    goto :goto_0

    .line 28
    :cond_1
    const/4 p0, 0x0

    .line 29
    return-object p0
.end method

.method public generateDefaultLayoutParams()Landroid/view/ViewGroup$LayoutParams;
    .locals 1

    .line 1
    new-instance p0, Lbi0;

    .line 2
    .line 3
    const/4 v0, -0x1

    .line 4
    invoke-direct {p0, v0, v0}, Landroid/view/ViewGroup$MarginLayoutParams;-><init>(II)V

    .line 5
    .line 6
    .line 7
    const/4 v0, 0x0

    .line 8
    iput v0, p0, Lbi0;->a:I

    .line 9
    .line 10
    return-object p0
.end method

.method public generateLayoutParams(Landroid/util/AttributeSet;)Landroid/view/ViewGroup$LayoutParams;
    .locals 3

    .line 42
    new-instance v0, Lbi0;

    invoke-virtual {p0}, Landroid/view/View;->getContext()Landroid/content/Context;

    move-result-object p0

    .line 43
    invoke-direct {v0, p0, p1}, Landroid/view/ViewGroup$MarginLayoutParams;-><init>(Landroid/content/Context;Landroid/util/AttributeSet;)V

    const/4 v1, 0x0

    .line 44
    iput v1, v0, Lbi0;->a:I

    .line 45
    sget-object v2, Lei0;->LAYOUT_ATTRS:[I

    invoke-virtual {p0, p1, v2}, Landroid/content/Context;->obtainStyledAttributes(Landroid/util/AttributeSet;[I)Landroid/content/res/TypedArray;

    move-result-object p0

    .line 46
    invoke-virtual {p0, v1, v1}, Landroid/content/res/TypedArray;->getInt(II)I

    move-result p1

    iput p1, v0, Lbi0;->a:I

    .line 47
    invoke-virtual {p0}, Landroid/content/res/TypedArray;->recycle()V

    return-object v0
.end method

.method public generateLayoutParams(Landroid/view/ViewGroup$LayoutParams;)Landroid/view/ViewGroup$LayoutParams;
    .locals 1

    .line 1
    instance-of p0, p1, Lbi0;

    .line 2
    .line 3
    const/4 v0, 0x0

    .line 4
    if-eqz p0, :cond_0

    .line 5
    .line 6
    new-instance p0, Lbi0;

    .line 7
    .line 8
    check-cast p1, Lbi0;

    .line 9
    .line 10
    invoke-direct {p0, p1}, Landroid/view/ViewGroup$MarginLayoutParams;-><init>(Landroid/view/ViewGroup$MarginLayoutParams;)V

    .line 11
    .line 12
    .line 13
    iput v0, p0, Lbi0;->a:I

    .line 14
    .line 15
    iget p1, p1, Lbi0;->a:I

    .line 16
    .line 17
    iput p1, p0, Lbi0;->a:I

    .line 18
    .line 19
    return-object p0

    .line 20
    :cond_0
    instance-of p0, p1, Landroid/view/ViewGroup$MarginLayoutParams;

    .line 21
    .line 22
    if-eqz p0, :cond_1

    .line 23
    .line 24
    new-instance p0, Lbi0;

    .line 25
    .line 26
    check-cast p1, Landroid/view/ViewGroup$MarginLayoutParams;

    .line 27
    .line 28
    invoke-direct {p0, p1}, Landroid/view/ViewGroup$MarginLayoutParams;-><init>(Landroid/view/ViewGroup$MarginLayoutParams;)V

    .line 29
    .line 30
    .line 31
    iput v0, p0, Lbi0;->a:I

    .line 32
    .line 33
    return-object p0

    .line 34
    :cond_1
    new-instance p0, Lbi0;

    .line 35
    .line 36
    invoke-direct {p0, p1}, Landroid/view/ViewGroup$MarginLayoutParams;-><init>(Landroid/view/ViewGroup$LayoutParams;)V

    .line 37
    .line 38
    .line 39
    iput v0, p0, Lbi0;->a:I

    .line 40
    .line 41
    return-object p0
.end method

.method public getDrawerElevation()F
    .locals 1

    .line 1
    sget-boolean v0, Lei0;->SET_DRAWER_SHADOW_FROM_ELEVATION:Z

    .line 2
    .line 3
    if-eqz v0, :cond_0

    .line 4
    .line 5
    iget p0, p0, Lei0;->mDrawerElevation:F

    .line 6
    .line 7
    return p0

    .line 8
    :cond_0
    const/4 p0, 0x0

    .line 9
    return p0
.end method

.method public getDrawerLockMode(I)I
    .locals 3

    .line 1
    sget-object v0, Lu63;->a:Ljava/util/WeakHashMap;

    .line 2
    .line 3
    invoke-virtual {p0}, Landroid/view/View;->getLayoutDirection()I

    .line 4
    .line 5
    .line 6
    move-result v0

    .line 7
    const/4 v1, 0x3

    .line 8
    if-eq p1, v1, :cond_8

    .line 9
    .line 10
    const/4 v2, 0x5

    .line 11
    if-eq p1, v2, :cond_5

    .line 12
    .line 13
    const v2, 0x800003

    .line 14
    .line 15
    .line 16
    if-eq p1, v2, :cond_2

    .line 17
    .line 18
    const v2, 0x800005

    .line 19
    .line 20
    .line 21
    if-ne p1, v2, :cond_b

    .line 22
    .line 23
    iget p1, p0, Lei0;->mLockModeEnd:I

    .line 24
    .line 25
    if-eq p1, v1, :cond_0

    .line 26
    .line 27
    return p1

    .line 28
    :cond_0
    if-nez v0, :cond_1

    .line 29
    .line 30
    iget p0, p0, Lei0;->mLockModeRight:I

    .line 31
    .line 32
    goto :goto_0

    .line 33
    :cond_1
    iget p0, p0, Lei0;->mLockModeLeft:I

    .line 34
    .line 35
    :goto_0
    if-eq p0, v1, :cond_b

    .line 36
    .line 37
    return p0

    .line 38
    :cond_2
    iget p1, p0, Lei0;->mLockModeStart:I

    .line 39
    .line 40
    if-eq p1, v1, :cond_3

    .line 41
    .line 42
    return p1

    .line 43
    :cond_3
    if-nez v0, :cond_4

    .line 44
    .line 45
    iget p0, p0, Lei0;->mLockModeLeft:I

    .line 46
    .line 47
    goto :goto_1

    .line 48
    :cond_4
    iget p0, p0, Lei0;->mLockModeRight:I

    .line 49
    .line 50
    :goto_1
    if-eq p0, v1, :cond_b

    .line 51
    .line 52
    return p0

    .line 53
    :cond_5
    iget p1, p0, Lei0;->mLockModeRight:I

    .line 54
    .line 55
    if-eq p1, v1, :cond_6

    .line 56
    .line 57
    return p1

    .line 58
    :cond_6
    if-nez v0, :cond_7

    .line 59
    .line 60
    iget p0, p0, Lei0;->mLockModeEnd:I

    .line 61
    .line 62
    goto :goto_2

    .line 63
    :cond_7
    iget p0, p0, Lei0;->mLockModeStart:I

    .line 64
    .line 65
    :goto_2
    if-eq p0, v1, :cond_b

    .line 66
    .line 67
    return p0

    .line 68
    :cond_8
    iget p1, p0, Lei0;->mLockModeLeft:I

    .line 69
    .line 70
    if-eq p1, v1, :cond_9

    .line 71
    .line 72
    return p1

    .line 73
    :cond_9
    if-nez v0, :cond_a

    .line 74
    .line 75
    iget p0, p0, Lei0;->mLockModeStart:I

    .line 76
    .line 77
    goto :goto_3

    .line 78
    :cond_a
    iget p0, p0, Lei0;->mLockModeEnd:I

    .line 79
    .line 80
    :goto_3
    if-eq p0, v1, :cond_b

    .line 81
    .line 82
    return p0

    .line 83
    :cond_b
    const/4 p0, 0x0

    .line 84
    return p0
.end method

.method public getDrawerLockMode(Landroid/view/View;)I
    .locals 1

    .line 85
    invoke-virtual {p0, p1}, Lei0;->isDrawerView(Landroid/view/View;)Z

    move-result v0

    if-eqz v0, :cond_0

    .line 86
    invoke-virtual {p1}, Landroid/view/View;->getLayoutParams()Landroid/view/ViewGroup$LayoutParams;

    move-result-object p1

    check-cast p1, Lbi0;

    iget p1, p1, Lbi0;->a:I

    .line 87
    invoke-virtual {p0, p1}, Lei0;->getDrawerLockMode(I)I

    move-result p0

    return p0

    .line 88
    :cond_0
    const-string p0, "View "

    const-string v0, " is not a drawer"

    invoke-static {p1, v0, p0}, Lp42;->n(Ljava/lang/Object;Ljava/lang/Object;Ljava/lang/String;)V

    const/4 p0, 0x0

    return p0
.end method

.method public getDrawerTitle(I)Ljava/lang/CharSequence;
    .locals 1

    .line 1
    sget-object v0, Lu63;->a:Ljava/util/WeakHashMap;

    .line 2
    .line 3
    invoke-virtual {p0}, Landroid/view/View;->getLayoutDirection()I

    .line 4
    .line 5
    .line 6
    move-result v0

    .line 7
    invoke-static {p1, v0}, Landroid/view/Gravity;->getAbsoluteGravity(II)I

    .line 8
    .line 9
    .line 10
    move-result p1

    .line 11
    const/4 v0, 0x3

    .line 12
    if-ne p1, v0, :cond_0

    .line 13
    .line 14
    iget-object p0, p0, Lei0;->mTitleLeft:Ljava/lang/CharSequence;

    .line 15
    .line 16
    return-object p0

    .line 17
    :cond_0
    const/4 v0, 0x5

    .line 18
    if-ne p1, v0, :cond_1

    .line 19
    .line 20
    iget-object p0, p0, Lei0;->mTitleRight:Ljava/lang/CharSequence;

    .line 21
    .line 22
    return-object p0

    .line 23
    :cond_1
    const/4 p0, 0x0

    .line 24
    return-object p0
.end method

.method public getDrawerViewAbsoluteGravity(Landroid/view/View;)I
    .locals 1

    .line 1
    invoke-virtual {p1}, Landroid/view/View;->getLayoutParams()Landroid/view/ViewGroup$LayoutParams;

    .line 2
    .line 3
    .line 4
    move-result-object p1

    .line 5
    check-cast p1, Lbi0;

    .line 6
    .line 7
    iget p1, p1, Lbi0;->a:I

    .line 8
    .line 9
    sget-object v0, Lu63;->a:Ljava/util/WeakHashMap;

    .line 10
    .line 11
    invoke-virtual {p0}, Landroid/view/View;->getLayoutDirection()I

    .line 12
    .line 13
    .line 14
    move-result p0

    .line 15
    invoke-static {p1, p0}, Landroid/view/Gravity;->getAbsoluteGravity(II)I

    .line 16
    .line 17
    .line 18
    move-result p0

    .line 19
    return p0
.end method

.method public getDrawerViewOffset(Landroid/view/View;)F
    .locals 0

    .line 1
    invoke-virtual {p1}, Landroid/view/View;->getLayoutParams()Landroid/view/ViewGroup$LayoutParams;

    .line 2
    .line 3
    .line 4
    move-result-object p0

    .line 5
    check-cast p0, Lbi0;

    .line 6
    .line 7
    iget p0, p0, Lbi0;->b:F

    .line 8
    .line 9
    return p0
.end method

.method public getStatusBarBackgroundDrawable()Landroid/graphics/drawable/Drawable;
    .locals 0

    .line 1
    iget-object p0, p0, Lei0;->mStatusBarBackground:Landroid/graphics/drawable/Drawable;

    .line 2
    .line 3
    return-object p0
.end method

.method public isContentView(Landroid/view/View;)Z
    .locals 0

    .line 1
    invoke-virtual {p1}, Landroid/view/View;->getLayoutParams()Landroid/view/ViewGroup$LayoutParams;

    .line 2
    .line 3
    .line 4
    move-result-object p0

    .line 5
    check-cast p0, Lbi0;

    .line 6
    .line 7
    iget p0, p0, Lbi0;->a:I

    .line 8
    .line 9
    if-nez p0, :cond_0

    .line 10
    .line 11
    const/4 p0, 0x1

    .line 12
    return p0

    .line 13
    :cond_0
    const/4 p0, 0x0

    .line 14
    return p0
.end method

.method public isDrawerOpen(I)Z
    .locals 0

    .line 31
    invoke-virtual {p0, p1}, Lei0;->findDrawerWithGravity(I)Landroid/view/View;

    move-result-object p1

    if-eqz p1, :cond_0

    .line 32
    invoke-virtual {p0, p1}, Lei0;->isDrawerOpen(Landroid/view/View;)Z

    move-result p0

    return p0

    :cond_0
    const/4 p0, 0x0

    return p0
.end method

.method public isDrawerOpen(Landroid/view/View;)Z
    .locals 1

    .line 1
    invoke-virtual {p0, p1}, Lei0;->isDrawerView(Landroid/view/View;)Z

    .line 2
    .line 3
    .line 4
    move-result p0

    .line 5
    if-eqz p0, :cond_1

    .line 6
    .line 7
    invoke-virtual {p1}, Landroid/view/View;->getLayoutParams()Landroid/view/ViewGroup$LayoutParams;

    .line 8
    .line 9
    .line 10
    move-result-object p0

    .line 11
    check-cast p0, Lbi0;

    .line 12
    .line 13
    iget p0, p0, Lbi0;->d:I

    .line 14
    .line 15
    const/4 p1, 0x1

    .line 16
    and-int/2addr p0, p1

    .line 17
    if-ne p0, p1, :cond_0

    .line 18
    .line 19
    return p1

    .line 20
    :cond_0
    const/4 p0, 0x0

    .line 21
    return p0

    .line 22
    :cond_1
    const-string p0, "View "

    .line 23
    .line 24
    const-string v0, " is not a drawer"

    .line 25
    .line 26
    invoke-static {p1, v0, p0}, Lp42;->n(Ljava/lang/Object;Ljava/lang/Object;Ljava/lang/String;)V

    .line 27
    .line 28
    .line 29
    const/4 p0, 0x0

    .line 30
    return p0
.end method

.method public isDrawerView(Landroid/view/View;)Z
    .locals 1

    .line 1
    invoke-virtual {p1}, Landroid/view/View;->getLayoutParams()Landroid/view/ViewGroup$LayoutParams;

    .line 2
    .line 3
    .line 4
    move-result-object p0

    .line 5
    check-cast p0, Lbi0;

    .line 6
    .line 7
    iget p0, p0, Lbi0;->a:I

    .line 8
    .line 9
    sget-object v0, Lu63;->a:Ljava/util/WeakHashMap;

    .line 10
    .line 11
    invoke-virtual {p1}, Landroid/view/View;->getLayoutDirection()I

    .line 12
    .line 13
    .line 14
    move-result p1

    .line 15
    invoke-static {p0, p1}, Landroid/view/Gravity;->getAbsoluteGravity(II)I

    .line 16
    .line 17
    .line 18
    move-result p0

    .line 19
    and-int/lit8 p1, p0, 0x3

    .line 20
    .line 21
    const/4 v0, 0x1

    .line 22
    if-eqz p1, :cond_0

    .line 23
    .line 24
    return v0

    .line 25
    :cond_0
    and-int/lit8 p0, p0, 0x5

    .line 26
    .line 27
    if-eqz p0, :cond_1

    .line 28
    .line 29
    return v0

    .line 30
    :cond_1
    const/4 p0, 0x0

    .line 31
    return p0
.end method

.method public isDrawerVisible(I)Z
    .locals 0

    .line 33
    invoke-virtual {p0, p1}, Lei0;->findDrawerWithGravity(I)Landroid/view/View;

    move-result-object p1

    if-eqz p1, :cond_0

    .line 34
    invoke-virtual {p0, p1}, Lei0;->isDrawerVisible(Landroid/view/View;)Z

    move-result p0

    return p0

    :cond_0
    const/4 p0, 0x0

    return p0
.end method

.method public isDrawerVisible(Landroid/view/View;)Z
    .locals 1

    .line 1
    invoke-virtual {p0, p1}, Lei0;->isDrawerView(Landroid/view/View;)Z

    .line 2
    .line 3
    .line 4
    move-result p0

    .line 5
    if-eqz p0, :cond_1

    .line 6
    .line 7
    invoke-virtual {p1}, Landroid/view/View;->getLayoutParams()Landroid/view/ViewGroup$LayoutParams;

    .line 8
    .line 9
    .line 10
    move-result-object p0

    .line 11
    check-cast p0, Lbi0;

    .line 12
    .line 13
    iget p0, p0, Lbi0;->b:F

    .line 14
    .line 15
    const/4 p1, 0x0

    .line 16
    cmpl-float p0, p0, p1

    .line 17
    .line 18
    if-lez p0, :cond_0

    .line 19
    .line 20
    const/4 p0, 0x1

    .line 21
    return p0

    .line 22
    :cond_0
    const/4 p0, 0x0

    .line 23
    return p0

    .line 24
    :cond_1
    const-string p0, "View "

    .line 25
    .line 26
    const-string v0, " is not a drawer"

    .line 27
    .line 28
    invoke-static {p1, v0, p0}, Lp42;->n(Ljava/lang/Object;Ljava/lang/Object;Ljava/lang/String;)V

    .line 29
    .line 30
    .line 31
    const/4 p0, 0x0

    .line 32
    return p0
.end method

.method public moveDrawerToOffset(Landroid/view/View;F)V
    .locals 2

    .line 1
    invoke-virtual {p0, p1}, Lei0;->getDrawerViewOffset(Landroid/view/View;)F

    .line 2
    .line 3
    .line 4
    move-result v0

    .line 5
    invoke-virtual {p1}, Landroid/view/View;->getWidth()I

    .line 6
    .line 7
    .line 8
    move-result v1

    .line 9
    int-to-float v1, v1

    .line 10
    mul-float/2addr v0, v1

    .line 11
    float-to-int v0, v0

    .line 12
    mul-float/2addr v1, p2

    .line 13
    float-to-int v1, v1

    .line 14
    sub-int/2addr v1, v0

    .line 15
    const/4 v0, 0x3

    .line 16
    invoke-virtual {p0, p1, v0}, Lei0;->checkDrawerViewAbsoluteGravity(Landroid/view/View;I)Z

    .line 17
    .line 18
    .line 19
    move-result v0

    .line 20
    if-nez v0, :cond_0

    .line 21
    .line 22
    neg-int v1, v1

    .line 23
    :cond_0
    invoke-virtual {p1, v1}, Landroid/view/View;->offsetLeftAndRight(I)V

    .line 24
    .line 25
    .line 26
    invoke-virtual {p0, p1, p2}, Lei0;->setDrawerViewOffset(Landroid/view/View;F)V

    .line 27
    .line 28
    .line 29
    return-void
.end method

.method public onAttachedToWindow()V
    .locals 1

    .line 1
    invoke-super {p0}, Landroid/view/ViewGroup;->onAttachedToWindow()V

    .line 2
    .line 3
    .line 4
    const/4 v0, 0x1

    .line 5
    iput-boolean v0, p0, Lei0;->mFirstLayout:Z

    .line 6
    .line 7
    return-void
.end method

.method public onDetachedFromWindow()V
    .locals 1

    .line 1
    invoke-super {p0}, Landroid/view/ViewGroup;->onDetachedFromWindow()V

    .line 2
    .line 3
    .line 4
    const/4 v0, 0x1

    .line 5
    iput-boolean v0, p0, Lei0;->mFirstLayout:Z

    .line 6
    .line 7
    return-void
.end method

.method public onDraw(Landroid/graphics/Canvas;)V
    .locals 4

    .line 1
    invoke-super {p0, p1}, Landroid/view/View;->onDraw(Landroid/graphics/Canvas;)V

    .line 2
    .line 3
    .line 4
    iget-boolean v0, p0, Lei0;->mDrawStatusBarBackground:Z

    .line 5
    .line 6
    if-eqz v0, :cond_1

    .line 7
    .line 8
    iget-object v0, p0, Lei0;->mStatusBarBackground:Landroid/graphics/drawable/Drawable;

    .line 9
    .line 10
    if-eqz v0, :cond_1

    .line 11
    .line 12
    iget-object v0, p0, Lei0;->mLastInsets:Ljava/lang/Object;

    .line 13
    .line 14
    const/4 v1, 0x0

    .line 15
    if-eqz v0, :cond_0

    .line 16
    .line 17
    check-cast v0, Landroid/view/WindowInsets;

    .line 18
    .line 19
    invoke-virtual {v0}, Landroid/view/WindowInsets;->getSystemWindowInsetTop()I

    .line 20
    .line 21
    .line 22
    move-result v0

    .line 23
    goto :goto_0

    .line 24
    :cond_0
    move v0, v1

    .line 25
    :goto_0
    if-lez v0, :cond_1

    .line 26
    .line 27
    iget-object v2, p0, Lei0;->mStatusBarBackground:Landroid/graphics/drawable/Drawable;

    .line 28
    .line 29
    invoke-virtual {p0}, Landroid/view/View;->getWidth()I

    .line 30
    .line 31
    .line 32
    move-result v3

    .line 33
    invoke-virtual {v2, v1, v1, v3, v0}, Landroid/graphics/drawable/Drawable;->setBounds(IIII)V

    .line 34
    .line 35
    .line 36
    iget-object p0, p0, Lei0;->mStatusBarBackground:Landroid/graphics/drawable/Drawable;

    .line 37
    .line 38
    invoke-virtual {p0, p1}, Landroid/graphics/drawable/Drawable;->draw(Landroid/graphics/Canvas;)V

    .line 39
    .line 40
    .line 41
    :cond_1
    return-void
.end method

.method public onInterceptTouchEvent(Landroid/view/MotionEvent;)Z
    .locals 8

    .line 1
    invoke-virtual {p1}, Landroid/view/MotionEvent;->getActionMasked()I

    .line 2
    .line 3
    .line 4
    move-result v0

    .line 5
    iget-object v1, p0, Lei0;->mLeftDragger:Lx63;

    .line 6
    .line 7
    invoke-virtual {v1, p1}, Lx63;->r(Landroid/view/MotionEvent;)Z

    .line 8
    .line 9
    .line 10
    move-result v1

    .line 11
    iget-object v2, p0, Lei0;->mRightDragger:Lx63;

    .line 12
    .line 13
    invoke-virtual {v2, p1}, Lx63;->r(Landroid/view/MotionEvent;)Z

    .line 14
    .line 15
    .line 16
    move-result v2

    .line 17
    or-int/2addr v1, v2

    .line 18
    const/4 v2, 0x1

    .line 19
    const/4 v3, 0x0

    .line 20
    if-eqz v0, :cond_4

    .line 21
    .line 22
    if-eq v0, v2, :cond_2

    .line 23
    .line 24
    const/4 p1, 0x2

    .line 25
    if-eq v0, p1, :cond_0

    .line 26
    .line 27
    const/4 p1, 0x3

    .line 28
    if-eq v0, p1, :cond_2

    .line 29
    .line 30
    goto :goto_1

    .line 31
    :cond_0
    iget-object p1, p0, Lei0;->mLeftDragger:Lx63;

    .line 32
    .line 33
    iget-object v0, p1, Lx63;->d:[F

    .line 34
    .line 35
    array-length v0, v0

    .line 36
    move v4, v3

    .line 37
    :goto_0
    if-ge v4, v0, :cond_3

    .line 38
    .line 39
    iget v5, p1, Lx63;->k:I

    .line 40
    .line 41
    shl-int v6, v2, v4

    .line 42
    .line 43
    and-int/2addr v5, v6

    .line 44
    if-eqz v5, :cond_1

    .line 45
    .line 46
    iget-object v5, p1, Lx63;->f:[F

    .line 47
    .line 48
    aget v5, v5, v4

    .line 49
    .line 50
    iget-object v6, p1, Lx63;->d:[F

    .line 51
    .line 52
    aget v6, v6, v4

    .line 53
    .line 54
    sub-float/2addr v5, v6

    .line 55
    iget-object v6, p1, Lx63;->g:[F

    .line 56
    .line 57
    aget v6, v6, v4

    .line 58
    .line 59
    iget-object v7, p1, Lx63;->e:[F

    .line 60
    .line 61
    aget v7, v7, v4

    .line 62
    .line 63
    sub-float/2addr v6, v7

    .line 64
    iget v7, p1, Lx63;->b:I

    .line 65
    .line 66
    mul-float/2addr v5, v5

    .line 67
    mul-float/2addr v6, v6

    .line 68
    add-float/2addr v6, v5

    .line 69
    mul-int/2addr v7, v7

    .line 70
    int-to-float v5, v7

    .line 71
    cmpl-float v5, v6, v5

    .line 72
    .line 73
    if-lez v5, :cond_1

    .line 74
    .line 75
    iget-object p1, p0, Lei0;->mLeftCallback:Ldi0;

    .line 76
    .line 77
    iget-object v0, p1, Ldi0;->d:Lei0;

    .line 78
    .line 79
    iget-object p1, p1, Ldi0;->c:Ln4;

    .line 80
    .line 81
    invoke-virtual {v0, p1}, Landroid/view/View;->removeCallbacks(Ljava/lang/Runnable;)Z

    .line 82
    .line 83
    .line 84
    iget-object p1, p0, Lei0;->mRightCallback:Ldi0;

    .line 85
    .line 86
    iget-object v0, p1, Ldi0;->d:Lei0;

    .line 87
    .line 88
    iget-object p1, p1, Ldi0;->c:Ln4;

    .line 89
    .line 90
    invoke-virtual {v0, p1}, Landroid/view/View;->removeCallbacks(Ljava/lang/Runnable;)Z

    .line 91
    .line 92
    .line 93
    goto :goto_1

    .line 94
    :cond_1
    add-int/lit8 v4, v4, 0x1

    .line 95
    .line 96
    goto :goto_0

    .line 97
    :cond_2
    invoke-virtual {p0, v2}, Lei0;->closeDrawers(Z)V

    .line 98
    .line 99
    .line 100
    iput-boolean v3, p0, Lei0;->mDisallowInterceptRequested:Z

    .line 101
    .line 102
    iput-boolean v3, p0, Lei0;->mChildrenCanceledTouch:Z

    .line 103
    .line 104
    :cond_3
    :goto_1
    move p1, v3

    .line 105
    goto :goto_3

    .line 106
    :cond_4
    invoke-virtual {p1}, Landroid/view/MotionEvent;->getX()F

    .line 107
    .line 108
    .line 109
    move-result v0

    .line 110
    invoke-virtual {p1}, Landroid/view/MotionEvent;->getY()F

    .line 111
    .line 112
    .line 113
    move-result p1

    .line 114
    iput v0, p0, Lei0;->mInitialMotionX:F

    .line 115
    .line 116
    iput p1, p0, Lei0;->mInitialMotionY:F

    .line 117
    .line 118
    iget v4, p0, Lei0;->mScrimOpacity:F

    .line 119
    .line 120
    const/4 v5, 0x0

    .line 121
    cmpl-float v4, v4, v5

    .line 122
    .line 123
    if-lez v4, :cond_5

    .line 124
    .line 125
    iget-object v4, p0, Lei0;->mLeftDragger:Lx63;

    .line 126
    .line 127
    float-to-int v0, v0

    .line 128
    float-to-int p1, p1

    .line 129
    invoke-virtual {v4, v0, p1}, Lx63;->i(II)Landroid/view/View;

    .line 130
    .line 131
    .line 132
    move-result-object p1

    .line 133
    if-eqz p1, :cond_5

    .line 134
    .line 135
    invoke-virtual {p0, p1}, Lei0;->isContentView(Landroid/view/View;)Z

    .line 136
    .line 137
    .line 138
    move-result p1

    .line 139
    if-eqz p1, :cond_5

    .line 140
    .line 141
    move p1, v2

    .line 142
    goto :goto_2

    .line 143
    :cond_5
    move p1, v3

    .line 144
    :goto_2
    iput-boolean v3, p0, Lei0;->mDisallowInterceptRequested:Z

    .line 145
    .line 146
    iput-boolean v3, p0, Lei0;->mChildrenCanceledTouch:Z

    .line 147
    .line 148
    :goto_3
    if-nez v1, :cond_7

    .line 149
    .line 150
    if-nez p1, :cond_7

    .line 151
    .line 152
    invoke-virtual {p0}, Landroid/view/ViewGroup;->getChildCount()I

    .line 153
    .line 154
    .line 155
    move-result p1

    .line 156
    move v0, v3

    .line 157
    :goto_4
    if-ge v0, p1, :cond_6

    .line 158
    .line 159
    invoke-virtual {p0, v0}, Landroid/view/ViewGroup;->getChildAt(I)Landroid/view/View;

    .line 160
    .line 161
    .line 162
    move-result-object v1

    .line 163
    invoke-virtual {v1}, Landroid/view/View;->getLayoutParams()Landroid/view/ViewGroup$LayoutParams;

    .line 164
    .line 165
    .line 166
    move-result-object v1

    .line 167
    check-cast v1, Lbi0;

    .line 168
    .line 169
    iget-boolean v1, v1, Lbi0;->c:Z

    .line 170
    .line 171
    if-nez v1, :cond_7

    .line 172
    .line 173
    add-int/lit8 v0, v0, 0x1

    .line 174
    .line 175
    goto :goto_4

    .line 176
    :cond_6
    iget-boolean p0, p0, Lei0;->mChildrenCanceledTouch:Z

    .line 177
    .line 178
    if-nez p0, :cond_7

    .line 179
    .line 180
    return v3

    .line 181
    :cond_7
    return v2
.end method

.method public onKeyDown(ILandroid/view/KeyEvent;)Z
    .locals 1

    .line 1
    const/4 v0, 0x4

    .line 2
    if-ne p1, v0, :cond_0

    .line 3
    .line 4
    invoke-virtual {p0}, Lei0;->findVisibleDrawer()Landroid/view/View;

    .line 5
    .line 6
    .line 7
    move-result-object v0

    .line 8
    if-eqz v0, :cond_0

    .line 9
    .line 10
    invoke-virtual {p2}, Landroid/view/KeyEvent;->startTracking()V

    .line 11
    .line 12
    .line 13
    const/4 p0, 0x1

    .line 14
    return p0

    .line 15
    :cond_0
    invoke-super {p0, p1, p2}, Landroid/view/View;->onKeyDown(ILandroid/view/KeyEvent;)Z

    .line 16
    .line 17
    .line 18
    move-result p0

    .line 19
    return p0
.end method

.method public onKeyUp(ILandroid/view/KeyEvent;)Z
    .locals 1

    .line 1
    const/4 v0, 0x4

    .line 2
    if-ne p1, v0, :cond_2

    .line 3
    .line 4
    invoke-virtual {p0}, Lei0;->findVisibleDrawer()Landroid/view/View;

    .line 5
    .line 6
    .line 7
    move-result-object p1

    .line 8
    if-eqz p1, :cond_0

    .line 9
    .line 10
    invoke-virtual {p0, p1}, Lei0;->getDrawerLockMode(Landroid/view/View;)I

    .line 11
    .line 12
    .line 13
    move-result p2

    .line 14
    if-nez p2, :cond_0

    .line 15
    .line 16
    invoke-virtual {p0}, Lei0;->closeDrawers()V

    .line 17
    .line 18
    .line 19
    :cond_0
    if-eqz p1, :cond_1

    .line 20
    .line 21
    const/4 p0, 0x1

    .line 22
    return p0

    .line 23
    :cond_1
    const/4 p0, 0x0

    .line 24
    return p0

    .line 25
    :cond_2
    invoke-super {p0, p1, p2}, Landroid/view/View;->onKeyUp(ILandroid/view/KeyEvent;)Z

    .line 26
    .line 27
    .line 28
    move-result p0

    .line 29
    return p0
.end method

.method public onLayout(ZIIII)V
    .locals 16

    .line 1
    move-object/from16 v0, p0

    .line 2
    .line 3
    const/4 v1, 0x1

    .line 4
    iput-boolean v1, v0, Lei0;->mInLayout:Z

    .line 5
    .line 6
    sub-int v2, p4, p2

    .line 7
    .line 8
    invoke-virtual {v0}, Landroid/view/ViewGroup;->getChildCount()I

    .line 9
    .line 10
    .line 11
    move-result v3

    .line 12
    const/4 v5, 0x0

    .line 13
    :goto_0
    if-ge v5, v3, :cond_a

    .line 14
    .line 15
    invoke-virtual {v0, v5}, Landroid/view/ViewGroup;->getChildAt(I)Landroid/view/View;

    .line 16
    .line 17
    .line 18
    move-result-object v6

    .line 19
    invoke-virtual {v6}, Landroid/view/View;->getVisibility()I

    .line 20
    .line 21
    .line 22
    move-result v7

    .line 23
    const/16 v8, 0x8

    .line 24
    .line 25
    if-eq v7, v8, :cond_9

    .line 26
    .line 27
    invoke-virtual {v6}, Landroid/view/View;->getLayoutParams()Landroid/view/ViewGroup$LayoutParams;

    .line 28
    .line 29
    .line 30
    move-result-object v7

    .line 31
    check-cast v7, Lbi0;

    .line 32
    .line 33
    invoke-virtual {v0, v6}, Lei0;->isContentView(Landroid/view/View;)Z

    .line 34
    .line 35
    .line 36
    move-result v8

    .line 37
    if-eqz v8, :cond_0

    .line 38
    .line 39
    iget v8, v7, Landroid/view/ViewGroup$MarginLayoutParams;->leftMargin:I

    .line 40
    .line 41
    iget v9, v7, Landroid/view/ViewGroup$MarginLayoutParams;->topMargin:I

    .line 42
    .line 43
    invoke-virtual {v6}, Landroid/view/View;->getMeasuredWidth()I

    .line 44
    .line 45
    .line 46
    move-result v10

    .line 47
    add-int/2addr v10, v8

    .line 48
    iget v7, v7, Landroid/view/ViewGroup$MarginLayoutParams;->topMargin:I

    .line 49
    .line 50
    invoke-virtual {v6}, Landroid/view/View;->getMeasuredHeight()I

    .line 51
    .line 52
    .line 53
    move-result v11

    .line 54
    add-int/2addr v11, v7

    .line 55
    invoke-virtual {v6, v8, v9, v10, v11}, Landroid/view/View;->layout(IIII)V

    .line 56
    .line 57
    .line 58
    goto/16 :goto_6

    .line 59
    .line 60
    :cond_0
    invoke-virtual {v6}, Landroid/view/View;->getMeasuredWidth()I

    .line 61
    .line 62
    .line 63
    move-result v8

    .line 64
    invoke-virtual {v6}, Landroid/view/View;->getMeasuredHeight()I

    .line 65
    .line 66
    .line 67
    move-result v9

    .line 68
    const/4 v10, 0x3

    .line 69
    invoke-virtual {v0, v6, v10}, Lei0;->checkDrawerViewAbsoluteGravity(Landroid/view/View;I)Z

    .line 70
    .line 71
    .line 72
    move-result v10

    .line 73
    if-eqz v10, :cond_1

    .line 74
    .line 75
    neg-int v10, v8

    .line 76
    int-to-float v11, v8

    .line 77
    iget v12, v7, Lbi0;->b:F

    .line 78
    .line 79
    mul-float v13, v11, v12

    .line 80
    .line 81
    float-to-int v13, v13

    .line 82
    add-int/2addr v10, v13

    .line 83
    add-int v13, v8, v10

    .line 84
    .line 85
    int-to-float v13, v13

    .line 86
    div-float/2addr v13, v11

    .line 87
    goto :goto_1

    .line 88
    :cond_1
    int-to-float v10, v8

    .line 89
    iget v12, v7, Lbi0;->b:F

    .line 90
    .line 91
    mul-float v11, v10, v12

    .line 92
    .line 93
    float-to-int v11, v11

    .line 94
    sub-int v11, v2, v11

    .line 95
    .line 96
    sub-int v13, v2, v11

    .line 97
    .line 98
    int-to-float v13, v13

    .line 99
    div-float/2addr v13, v10

    .line 100
    move v10, v11

    .line 101
    :goto_1
    cmpl-float v11, v13, v12

    .line 102
    .line 103
    if-eqz v11, :cond_2

    .line 104
    .line 105
    move v11, v1

    .line 106
    goto :goto_2

    .line 107
    :cond_2
    const/4 v11, 0x0

    .line 108
    :goto_2
    iget v12, v7, Lbi0;->a:I

    .line 109
    .line 110
    and-int/lit8 v12, v12, 0x70

    .line 111
    .line 112
    const/16 v14, 0x10

    .line 113
    .line 114
    if-eq v12, v14, :cond_4

    .line 115
    .line 116
    const/16 v14, 0x50

    .line 117
    .line 118
    if-eq v12, v14, :cond_3

    .line 119
    .line 120
    iget v12, v7, Landroid/view/ViewGroup$MarginLayoutParams;->topMargin:I

    .line 121
    .line 122
    add-int/2addr v8, v10

    .line 123
    add-int/2addr v9, v12

    .line 124
    invoke-virtual {v6, v10, v12, v8, v9}, Landroid/view/View;->layout(IIII)V

    .line 125
    .line 126
    .line 127
    goto :goto_4

    .line 128
    :cond_3
    sub-int v9, p5, p3

    .line 129
    .line 130
    iget v12, v7, Landroid/view/ViewGroup$MarginLayoutParams;->bottomMargin:I

    .line 131
    .line 132
    sub-int v12, v9, v12

    .line 133
    .line 134
    invoke-virtual {v6}, Landroid/view/View;->getMeasuredHeight()I

    .line 135
    .line 136
    .line 137
    move-result v14

    .line 138
    sub-int/2addr v12, v14

    .line 139
    add-int/2addr v8, v10

    .line 140
    iget v14, v7, Landroid/view/ViewGroup$MarginLayoutParams;->bottomMargin:I

    .line 141
    .line 142
    sub-int/2addr v9, v14

    .line 143
    invoke-virtual {v6, v10, v12, v8, v9}, Landroid/view/View;->layout(IIII)V

    .line 144
    .line 145
    .line 146
    goto :goto_4

    .line 147
    :cond_4
    sub-int v12, p5, p3

    .line 148
    .line 149
    sub-int v14, v12, v9

    .line 150
    .line 151
    div-int/lit8 v14, v14, 0x2

    .line 152
    .line 153
    iget v15, v7, Landroid/view/ViewGroup$MarginLayoutParams;->topMargin:I

    .line 154
    .line 155
    if-ge v14, v15, :cond_5

    .line 156
    .line 157
    move v14, v15

    .line 158
    goto :goto_3

    .line 159
    :cond_5
    add-int v15, v14, v9

    .line 160
    .line 161
    iget v1, v7, Landroid/view/ViewGroup$MarginLayoutParams;->bottomMargin:I

    .line 162
    .line 163
    sub-int v4, v12, v1

    .line 164
    .line 165
    if-le v15, v4, :cond_6

    .line 166
    .line 167
    sub-int/2addr v12, v1

    .line 168
    sub-int v14, v12, v9

    .line 169
    .line 170
    :cond_6
    :goto_3
    add-int/2addr v8, v10

    .line 171
    add-int/2addr v9, v14

    .line 172
    invoke-virtual {v6, v10, v14, v8, v9}, Landroid/view/View;->layout(IIII)V

    .line 173
    .line 174
    .line 175
    :goto_4
    if-eqz v11, :cond_7

    .line 176
    .line 177
    invoke-virtual {v0, v6, v13}, Lei0;->setDrawerViewOffset(Landroid/view/View;F)V

    .line 178
    .line 179
    .line 180
    :cond_7
    iget v1, v7, Lbi0;->b:F

    .line 181
    .line 182
    const/4 v4, 0x0

    .line 183
    cmpl-float v1, v1, v4

    .line 184
    .line 185
    if-lez v1, :cond_8

    .line 186
    .line 187
    const/4 v1, 0x0

    .line 188
    goto :goto_5

    .line 189
    :cond_8
    const/4 v1, 0x4

    .line 190
    :goto_5
    invoke-virtual {v6}, Landroid/view/View;->getVisibility()I

    .line 191
    .line 192
    .line 193
    move-result v4

    .line 194
    if-eq v4, v1, :cond_9

    .line 195
    .line 196
    invoke-virtual {v6, v1}, Landroid/view/View;->setVisibility(I)V

    .line 197
    .line 198
    .line 199
    :cond_9
    :goto_6
    add-int/lit8 v5, v5, 0x1

    .line 200
    .line 201
    const/4 v1, 0x1

    .line 202
    goto/16 :goto_0

    .line 203
    .line 204
    :cond_a
    const/4 v1, 0x0

    .line 205
    iput-boolean v1, v0, Lei0;->mInLayout:Z

    .line 206
    .line 207
    iput-boolean v1, v0, Lei0;->mFirstLayout:Z

    .line 208
    .line 209
    return-void
.end method

.method public onMeasure(II)V
    .locals 17

    .line 1
    move-object/from16 v0, p0

    .line 2
    .line 3
    invoke-static/range {p1 .. p1}, Landroid/view/View$MeasureSpec;->getMode(I)I

    .line 4
    .line 5
    .line 6
    move-result v1

    .line 7
    invoke-static/range {p2 .. p2}, Landroid/view/View$MeasureSpec;->getMode(I)I

    .line 8
    .line 9
    .line 10
    move-result v2

    .line 11
    invoke-static/range {p1 .. p1}, Landroid/view/View$MeasureSpec;->getSize(I)I

    .line 12
    .line 13
    .line 14
    move-result v3

    .line 15
    invoke-static/range {p2 .. p2}, Landroid/view/View$MeasureSpec;->getSize(I)I

    .line 16
    .line 17
    .line 18
    move-result v4

    .line 19
    const/high16 v5, 0x40000000    # 2.0f

    .line 20
    .line 21
    if-ne v1, v5, :cond_0

    .line 22
    .line 23
    if-eq v2, v5, :cond_2

    .line 24
    .line 25
    :cond_0
    invoke-virtual {v0}, Landroid/view/View;->isInEditMode()Z

    .line 26
    .line 27
    .line 28
    move-result v6

    .line 29
    if-eqz v6, :cond_12

    .line 30
    .line 31
    const/16 v6, 0x12c

    .line 32
    .line 33
    const/high16 v7, -0x80000000

    .line 34
    .line 35
    if-eq v1, v7, :cond_1

    .line 36
    .line 37
    if-nez v1, :cond_1

    .line 38
    .line 39
    move v3, v6

    .line 40
    :cond_1
    if-eq v2, v7, :cond_2

    .line 41
    .line 42
    if-nez v2, :cond_2

    .line 43
    .line 44
    move v4, v6

    .line 45
    :cond_2
    invoke-virtual {v0, v3, v4}, Landroid/view/View;->setMeasuredDimension(II)V

    .line 46
    .line 47
    .line 48
    iget-object v1, v0, Lei0;->mLastInsets:Ljava/lang/Object;

    .line 49
    .line 50
    const/4 v6, 0x0

    .line 51
    if-eqz v1, :cond_3

    .line 52
    .line 53
    sget-object v1, Lu63;->a:Ljava/util/WeakHashMap;

    .line 54
    .line 55
    invoke-virtual {v0}, Landroid/view/View;->getFitsSystemWindows()Z

    .line 56
    .line 57
    .line 58
    move-result v1

    .line 59
    if-eqz v1, :cond_3

    .line 60
    .line 61
    const/4 v1, 0x1

    .line 62
    goto :goto_0

    .line 63
    :cond_3
    move v1, v6

    .line 64
    :goto_0
    sget-object v7, Lu63;->a:Ljava/util/WeakHashMap;

    .line 65
    .line 66
    invoke-virtual {v0}, Landroid/view/View;->getLayoutDirection()I

    .line 67
    .line 68
    .line 69
    move-result v7

    .line 70
    invoke-virtual {v0}, Landroid/view/ViewGroup;->getChildCount()I

    .line 71
    .line 72
    .line 73
    move-result v8

    .line 74
    move v9, v6

    .line 75
    move v10, v9

    .line 76
    move v11, v10

    .line 77
    :goto_1
    if-ge v9, v8, :cond_11

    .line 78
    .line 79
    invoke-virtual {v0, v9}, Landroid/view/ViewGroup;->getChildAt(I)Landroid/view/View;

    .line 80
    .line 81
    .line 82
    move-result-object v12

    .line 83
    invoke-virtual {v12}, Landroid/view/View;->getVisibility()I

    .line 84
    .line 85
    .line 86
    move-result v13

    .line 87
    const/16 v14, 0x8

    .line 88
    .line 89
    if-eq v13, v14, :cond_e

    .line 90
    .line 91
    invoke-virtual {v12}, Landroid/view/View;->getLayoutParams()Landroid/view/ViewGroup$LayoutParams;

    .line 92
    .line 93
    .line 94
    move-result-object v13

    .line 95
    check-cast v13, Lbi0;

    .line 96
    .line 97
    const/4 v14, 0x3

    .line 98
    if-eqz v1, :cond_9

    .line 99
    .line 100
    iget v15, v13, Lbi0;->a:I

    .line 101
    .line 102
    invoke-static {v15, v7}, Landroid/view/Gravity;->getAbsoluteGravity(II)I

    .line 103
    .line 104
    .line 105
    move-result v15

    .line 106
    invoke-virtual {v12}, Landroid/view/View;->getFitsSystemWindows()Z

    .line 107
    .line 108
    .line 109
    move-result v16

    .line 110
    iget-object v2, v0, Lei0;->mLastInsets:Ljava/lang/Object;

    .line 111
    .line 112
    const/4 v5, 0x5

    .line 113
    if-eqz v16, :cond_6

    .line 114
    .line 115
    check-cast v2, Landroid/view/WindowInsets;

    .line 116
    .line 117
    if-ne v15, v14, :cond_4

    .line 118
    .line 119
    invoke-virtual {v2}, Landroid/view/WindowInsets;->getSystemWindowInsetLeft()I

    .line 120
    .line 121
    .line 122
    move-result v5

    .line 123
    invoke-virtual {v2}, Landroid/view/WindowInsets;->getSystemWindowInsetTop()I

    .line 124
    .line 125
    .line 126
    move-result v15

    .line 127
    invoke-virtual {v2}, Landroid/view/WindowInsets;->getSystemWindowInsetBottom()I

    .line 128
    .line 129
    .line 130
    move-result v14

    .line 131
    invoke-virtual {v2, v5, v15, v6, v14}, Landroid/view/WindowInsets;->replaceSystemWindowInsets(IIII)Landroid/view/WindowInsets;

    .line 132
    .line 133
    .line 134
    move-result-object v2

    .line 135
    goto :goto_2

    .line 136
    :cond_4
    if-ne v15, v5, :cond_5

    .line 137
    .line 138
    invoke-virtual {v2}, Landroid/view/WindowInsets;->getSystemWindowInsetTop()I

    .line 139
    .line 140
    .line 141
    move-result v5

    .line 142
    invoke-virtual {v2}, Landroid/view/WindowInsets;->getSystemWindowInsetRight()I

    .line 143
    .line 144
    .line 145
    move-result v14

    .line 146
    invoke-virtual {v2}, Landroid/view/WindowInsets;->getSystemWindowInsetBottom()I

    .line 147
    .line 148
    .line 149
    move-result v15

    .line 150
    invoke-virtual {v2, v6, v5, v14, v15}, Landroid/view/WindowInsets;->replaceSystemWindowInsets(IIII)Landroid/view/WindowInsets;

    .line 151
    .line 152
    .line 153
    move-result-object v2

    .line 154
    :cond_5
    :goto_2
    invoke-virtual {v12, v2}, Landroid/view/View;->dispatchApplyWindowInsets(Landroid/view/WindowInsets;)Landroid/view/WindowInsets;

    .line 155
    .line 156
    .line 157
    goto :goto_4

    .line 158
    :cond_6
    check-cast v2, Landroid/view/WindowInsets;

    .line 159
    .line 160
    const/4 v14, 0x3

    .line 161
    if-ne v15, v14, :cond_7

    .line 162
    .line 163
    invoke-virtual {v2}, Landroid/view/WindowInsets;->getSystemWindowInsetLeft()I

    .line 164
    .line 165
    .line 166
    move-result v5

    .line 167
    invoke-virtual {v2}, Landroid/view/WindowInsets;->getSystemWindowInsetTop()I

    .line 168
    .line 169
    .line 170
    move-result v14

    .line 171
    invoke-virtual {v2}, Landroid/view/WindowInsets;->getSystemWindowInsetBottom()I

    .line 172
    .line 173
    .line 174
    move-result v15

    .line 175
    invoke-virtual {v2, v5, v14, v6, v15}, Landroid/view/WindowInsets;->replaceSystemWindowInsets(IIII)Landroid/view/WindowInsets;

    .line 176
    .line 177
    .line 178
    move-result-object v2

    .line 179
    goto :goto_3

    .line 180
    :cond_7
    if-ne v15, v5, :cond_8

    .line 181
    .line 182
    invoke-virtual {v2}, Landroid/view/WindowInsets;->getSystemWindowInsetTop()I

    .line 183
    .line 184
    .line 185
    move-result v5

    .line 186
    invoke-virtual {v2}, Landroid/view/WindowInsets;->getSystemWindowInsetRight()I

    .line 187
    .line 188
    .line 189
    move-result v14

    .line 190
    invoke-virtual {v2}, Landroid/view/WindowInsets;->getSystemWindowInsetBottom()I

    .line 191
    .line 192
    .line 193
    move-result v15

    .line 194
    invoke-virtual {v2, v6, v5, v14, v15}, Landroid/view/WindowInsets;->replaceSystemWindowInsets(IIII)Landroid/view/WindowInsets;

    .line 195
    .line 196
    .line 197
    move-result-object v2

    .line 198
    :cond_8
    :goto_3
    invoke-virtual {v2}, Landroid/view/WindowInsets;->getSystemWindowInsetLeft()I

    .line 199
    .line 200
    .line 201
    move-result v5

    .line 202
    iput v5, v13, Landroid/view/ViewGroup$MarginLayoutParams;->leftMargin:I

    .line 203
    .line 204
    invoke-virtual {v2}, Landroid/view/WindowInsets;->getSystemWindowInsetTop()I

    .line 205
    .line 206
    .line 207
    move-result v5

    .line 208
    iput v5, v13, Landroid/view/ViewGroup$MarginLayoutParams;->topMargin:I

    .line 209
    .line 210
    invoke-virtual {v2}, Landroid/view/WindowInsets;->getSystemWindowInsetRight()I

    .line 211
    .line 212
    .line 213
    move-result v5

    .line 214
    iput v5, v13, Landroid/view/ViewGroup$MarginLayoutParams;->rightMargin:I

    .line 215
    .line 216
    invoke-virtual {v2}, Landroid/view/WindowInsets;->getSystemWindowInsetBottom()I

    .line 217
    .line 218
    .line 219
    move-result v2

    .line 220
    iput v2, v13, Landroid/view/ViewGroup$MarginLayoutParams;->bottomMargin:I

    .line 221
    .line 222
    :cond_9
    :goto_4
    invoke-virtual {v0, v12}, Lei0;->isContentView(Landroid/view/View;)Z

    .line 223
    .line 224
    .line 225
    move-result v2

    .line 226
    if-eqz v2, :cond_a

    .line 227
    .line 228
    iget v2, v13, Landroid/view/ViewGroup$MarginLayoutParams;->leftMargin:I

    .line 229
    .line 230
    sub-int v2, v3, v2

    .line 231
    .line 232
    iget v5, v13, Landroid/view/ViewGroup$MarginLayoutParams;->rightMargin:I

    .line 233
    .line 234
    sub-int/2addr v2, v5

    .line 235
    const/high16 v5, 0x40000000    # 2.0f

    .line 236
    .line 237
    invoke-static {v2, v5}, Landroid/view/View$MeasureSpec;->makeMeasureSpec(II)I

    .line 238
    .line 239
    .line 240
    move-result v2

    .line 241
    iget v14, v13, Landroid/view/ViewGroup$MarginLayoutParams;->topMargin:I

    .line 242
    .line 243
    sub-int v14, v4, v14

    .line 244
    .line 245
    iget v13, v13, Landroid/view/ViewGroup$MarginLayoutParams;->bottomMargin:I

    .line 246
    .line 247
    sub-int/2addr v14, v13

    .line 248
    invoke-static {v14, v5}, Landroid/view/View$MeasureSpec;->makeMeasureSpec(II)I

    .line 249
    .line 250
    .line 251
    move-result v13

    .line 252
    invoke-virtual {v12, v2, v13}, Landroid/view/View;->measure(II)V

    .line 253
    .line 254
    .line 255
    goto :goto_7

    .line 256
    :cond_a
    invoke-virtual {v0, v12}, Lei0;->isDrawerView(Landroid/view/View;)Z

    .line 257
    .line 258
    .line 259
    move-result v2

    .line 260
    if-eqz v2, :cond_10

    .line 261
    .line 262
    sget-boolean v2, Lei0;->SET_DRAWER_SHADOW_FROM_ELEVATION:Z

    .line 263
    .line 264
    if-eqz v2, :cond_b

    .line 265
    .line 266
    invoke-virtual {v12}, Landroid/view/View;->getElevation()F

    .line 267
    .line 268
    .line 269
    move-result v2

    .line 270
    iget v14, v0, Lei0;->mDrawerElevation:F

    .line 271
    .line 272
    cmpl-float v2, v2, v14

    .line 273
    .line 274
    if-eqz v2, :cond_b

    .line 275
    .line 276
    invoke-virtual {v12, v14}, Landroid/view/View;->setElevation(F)V

    .line 277
    .line 278
    .line 279
    :cond_b
    invoke-virtual {v0, v12}, Lei0;->getDrawerViewAbsoluteGravity(Landroid/view/View;)I

    .line 280
    .line 281
    .line 282
    move-result v2

    .line 283
    and-int/lit8 v2, v2, 0x7

    .line 284
    .line 285
    const/4 v14, 0x3

    .line 286
    if-ne v2, v14, :cond_c

    .line 287
    .line 288
    const/4 v14, 0x1

    .line 289
    goto :goto_5

    .line 290
    :cond_c
    move v14, v6

    .line 291
    :goto_5
    if-eqz v14, :cond_d

    .line 292
    .line 293
    if-nez v10, :cond_f

    .line 294
    .line 295
    const/4 v10, 0x1

    .line 296
    goto :goto_6

    .line 297
    :cond_d
    if-nez v11, :cond_f

    .line 298
    .line 299
    const/4 v11, 0x1

    .line 300
    :goto_6
    iget v2, v0, Lei0;->mMinDrawerMargin:I

    .line 301
    .line 302
    iget v14, v13, Landroid/view/ViewGroup$MarginLayoutParams;->leftMargin:I

    .line 303
    .line 304
    add-int/2addr v2, v14

    .line 305
    iget v14, v13, Landroid/view/ViewGroup$MarginLayoutParams;->rightMargin:I

    .line 306
    .line 307
    add-int/2addr v2, v14

    .line 308
    iget v14, v13, Landroid/view/ViewGroup$MarginLayoutParams;->width:I

    .line 309
    .line 310
    move/from16 v15, p1

    .line 311
    .line 312
    invoke-static {v15, v2, v14}, Landroid/view/ViewGroup;->getChildMeasureSpec(III)I

    .line 313
    .line 314
    .line 315
    move-result v2

    .line 316
    iget v14, v13, Landroid/view/ViewGroup$MarginLayoutParams;->topMargin:I

    .line 317
    .line 318
    iget v5, v13, Landroid/view/ViewGroup$MarginLayoutParams;->bottomMargin:I

    .line 319
    .line 320
    add-int/2addr v14, v5

    .line 321
    iget v5, v13, Landroid/view/ViewGroup$MarginLayoutParams;->height:I

    .line 322
    .line 323
    move/from16 v13, p2

    .line 324
    .line 325
    invoke-static {v13, v14, v5}, Landroid/view/ViewGroup;->getChildMeasureSpec(III)I

    .line 326
    .line 327
    .line 328
    move-result v5

    .line 329
    invoke-virtual {v12, v2, v5}, Landroid/view/View;->measure(II)V

    .line 330
    .line 331
    .line 332
    :cond_e
    :goto_7
    add-int/lit8 v9, v9, 0x1

    .line 333
    .line 334
    goto/16 :goto_1

    .line 335
    .line 336
    :cond_f
    invoke-static {v2}, Lei0;->gravityToString(I)Ljava/lang/String;

    .line 337
    .line 338
    .line 339
    move-result-object v0

    .line 340
    const-string v1, " but this DrawerLayout already has a drawer view along that edge"

    .line 341
    .line 342
    const-string v2, "Child drawer has absolute gravity "

    .line 343
    .line 344
    invoke-static {v0, v1, v2}, Lp42;->q(Ljava/lang/Object;Ljava/lang/Object;Ljava/lang/String;)V

    .line 345
    .line 346
    .line 347
    return-void

    .line 348
    :cond_10
    new-instance v0, Ljava/lang/IllegalStateException;

    .line 349
    .line 350
    new-instance v1, Ljava/lang/StringBuilder;

    .line 351
    .line 352
    const-string v2, "Child "

    .line 353
    .line 354
    invoke-direct {v1, v2}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 355
    .line 356
    .line 357
    invoke-virtual {v1, v12}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 358
    .line 359
    .line 360
    const-string v2, " at index "

    .line 361
    .line 362
    invoke-virtual {v1, v2}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 363
    .line 364
    .line 365
    invoke-virtual {v1, v9}, Ljava/lang/StringBuilder;->append(I)Ljava/lang/StringBuilder;

    .line 366
    .line 367
    .line 368
    const-string v2, " does not have a valid layout_gravity - must be Gravity.LEFT, Gravity.RIGHT or Gravity.NO_GRAVITY"

    .line 369
    .line 370
    invoke-virtual {v1, v2}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 371
    .line 372
    .line 373
    invoke-virtual {v1}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 374
    .line 375
    .line 376
    move-result-object v1

    .line 377
    invoke-direct {v0, v1}, Ljava/lang/IllegalStateException;-><init>(Ljava/lang/String;)V

    .line 378
    .line 379
    .line 380
    throw v0

    .line 381
    :cond_11
    return-void

    .line 382
    :cond_12
    const-string v0, "DrawerLayout must be measured with MeasureSpec.EXACTLY."

    .line 383
    .line 384
    invoke-static {v0}, Lkk;->h(Ljava/lang/String;)V

    .line 385
    .line 386
    .line 387
    return-void
.end method

.method public onRestoreInstanceState(Landroid/os/Parcelable;)V
    .locals 3

    .line 1
    instance-of v0, p1, Lci0;

    .line 2
    .line 3
    if-nez v0, :cond_0

    .line 4
    .line 5
    invoke-super {p0, p1}, Landroid/view/View;->onRestoreInstanceState(Landroid/os/Parcelable;)V

    .line 6
    .line 7
    .line 8
    return-void

    .line 9
    :cond_0
    check-cast p1, Lci0;

    .line 10
    .line 11
    iget-object v0, p1, Lg;->W:Landroid/os/Parcelable;

    .line 12
    .line 13
    invoke-super {p0, v0}, Landroid/view/View;->onRestoreInstanceState(Landroid/os/Parcelable;)V

    .line 14
    .line 15
    .line 16
    iget v0, p1, Lci0;->Y:I

    .line 17
    .line 18
    if-eqz v0, :cond_1

    .line 19
    .line 20
    invoke-virtual {p0, v0}, Lei0;->findDrawerWithGravity(I)Landroid/view/View;

    .line 21
    .line 22
    .line 23
    move-result-object v0

    .line 24
    if-eqz v0, :cond_1

    .line 25
    .line 26
    invoke-virtual {p0, v0}, Lei0;->openDrawer(Landroid/view/View;)V

    .line 27
    .line 28
    .line 29
    :cond_1
    iget v0, p1, Lci0;->Z:I

    .line 30
    .line 31
    const/4 v1, 0x3

    .line 32
    if-eq v0, v1, :cond_2

    .line 33
    .line 34
    invoke-virtual {p0, v0, v1}, Lei0;->setDrawerLockMode(II)V

    .line 35
    .line 36
    .line 37
    :cond_2
    iget v0, p1, Lci0;->a0:I

    .line 38
    .line 39
    if-eq v0, v1, :cond_3

    .line 40
    .line 41
    const/4 v2, 0x5

    .line 42
    invoke-virtual {p0, v0, v2}, Lei0;->setDrawerLockMode(II)V

    .line 43
    .line 44
    .line 45
    :cond_3
    iget v0, p1, Lci0;->b0:I

    .line 46
    .line 47
    if-eq v0, v1, :cond_4

    .line 48
    .line 49
    const v2, 0x800003

    .line 50
    .line 51
    .line 52
    invoke-virtual {p0, v0, v2}, Lei0;->setDrawerLockMode(II)V

    .line 53
    .line 54
    .line 55
    :cond_4
    iget p1, p1, Lci0;->c0:I

    .line 56
    .line 57
    if-eq p1, v1, :cond_5

    .line 58
    .line 59
    const v0, 0x800005

    .line 60
    .line 61
    .line 62
    invoke-virtual {p0, p1, v0}, Lei0;->setDrawerLockMode(II)V

    .line 63
    .line 64
    .line 65
    :cond_5
    return-void
.end method

.method public onRtlPropertiesChanged(I)V
    .locals 0

    .line 1
    invoke-virtual {p0}, Lei0;->b()V

    .line 2
    .line 3
    .line 4
    return-void
.end method

.method public onSaveInstanceState()Landroid/os/Parcelable;
    .locals 9

    .line 1
    invoke-super {p0}, Landroid/view/View;->onSaveInstanceState()Landroid/os/Parcelable;

    .line 2
    .line 3
    .line 4
    move-result-object v0

    .line 5
    new-instance v1, Lci0;

    .line 6
    .line 7
    invoke-direct {v1, v0}, Lg;-><init>(Landroid/os/Parcelable;)V

    .line 8
    .line 9
    .line 10
    const/4 v0, 0x0

    .line 11
    iput v0, v1, Lci0;->Y:I

    .line 12
    .line 13
    invoke-virtual {p0}, Landroid/view/ViewGroup;->getChildCount()I

    .line 14
    .line 15
    .line 16
    move-result v2

    .line 17
    move v3, v0

    .line 18
    :goto_0
    if-ge v3, v2, :cond_3

    .line 19
    .line 20
    invoke-virtual {p0, v3}, Landroid/view/ViewGroup;->getChildAt(I)Landroid/view/View;

    .line 21
    .line 22
    .line 23
    move-result-object v4

    .line 24
    invoke-virtual {v4}, Landroid/view/View;->getLayoutParams()Landroid/view/ViewGroup$LayoutParams;

    .line 25
    .line 26
    .line 27
    move-result-object v4

    .line 28
    check-cast v4, Lbi0;

    .line 29
    .line 30
    iget v5, v4, Lbi0;->d:I

    .line 31
    .line 32
    const/4 v6, 0x1

    .line 33
    if-ne v5, v6, :cond_0

    .line 34
    .line 35
    move v7, v6

    .line 36
    goto :goto_1

    .line 37
    :cond_0
    move v7, v0

    .line 38
    :goto_1
    const/4 v8, 0x2

    .line 39
    if-eq v5, v8, :cond_1

    .line 40
    .line 41
    move v6, v0

    .line 42
    :cond_1
    if-nez v7, :cond_2

    .line 43
    .line 44
    if-nez v6, :cond_2

    .line 45
    .line 46
    add-int/lit8 v3, v3, 0x1

    .line 47
    .line 48
    goto :goto_0

    .line 49
    :cond_2
    iget v0, v4, Lbi0;->a:I

    .line 50
    .line 51
    iput v0, v1, Lci0;->Y:I

    .line 52
    .line 53
    :cond_3
    iget v0, p0, Lei0;->mLockModeLeft:I

    .line 54
    .line 55
    iput v0, v1, Lci0;->Z:I

    .line 56
    .line 57
    iget v0, p0, Lei0;->mLockModeRight:I

    .line 58
    .line 59
    iput v0, v1, Lci0;->a0:I

    .line 60
    .line 61
    iget v0, p0, Lei0;->mLockModeStart:I

    .line 62
    .line 63
    iput v0, v1, Lci0;->b0:I

    .line 64
    .line 65
    iget p0, p0, Lei0;->mLockModeEnd:I

    .line 66
    .line 67
    iput p0, v1, Lci0;->c0:I

    .line 68
    .line 69
    return-object v1
.end method

.method public onTouchEvent(Landroid/view/MotionEvent;)Z
    .locals 6

    .line 1
    iget-object v0, p0, Lei0;->mLeftDragger:Lx63;

    .line 2
    .line 3
    invoke-virtual {v0, p1}, Lx63;->l(Landroid/view/MotionEvent;)V

    .line 4
    .line 5
    .line 6
    iget-object v0, p0, Lei0;->mRightDragger:Lx63;

    .line 7
    .line 8
    invoke-virtual {v0, p1}, Lx63;->l(Landroid/view/MotionEvent;)V

    .line 9
    .line 10
    .line 11
    invoke-virtual {p1}, Landroid/view/MotionEvent;->getAction()I

    .line 12
    .line 13
    .line 14
    move-result v0

    .line 15
    and-int/lit16 v0, v0, 0xff

    .line 16
    .line 17
    const/4 v1, 0x0

    .line 18
    const/4 v2, 0x1

    .line 19
    if-eqz v0, :cond_3

    .line 20
    .line 21
    if-eq v0, v2, :cond_1

    .line 22
    .line 23
    const/4 p1, 0x3

    .line 24
    if-eq v0, p1, :cond_0

    .line 25
    .line 26
    return v2

    .line 27
    :cond_0
    invoke-virtual {p0, v2}, Lei0;->closeDrawers(Z)V

    .line 28
    .line 29
    .line 30
    iput-boolean v1, p0, Lei0;->mDisallowInterceptRequested:Z

    .line 31
    .line 32
    iput-boolean v1, p0, Lei0;->mChildrenCanceledTouch:Z

    .line 33
    .line 34
    return v2

    .line 35
    :cond_1
    invoke-virtual {p1}, Landroid/view/MotionEvent;->getX()F

    .line 36
    .line 37
    .line 38
    move-result v0

    .line 39
    invoke-virtual {p1}, Landroid/view/MotionEvent;->getY()F

    .line 40
    .line 41
    .line 42
    move-result p1

    .line 43
    iget-object v3, p0, Lei0;->mLeftDragger:Lx63;

    .line 44
    .line 45
    float-to-int v4, v0

    .line 46
    float-to-int v5, p1

    .line 47
    invoke-virtual {v3, v4, v5}, Lx63;->i(II)Landroid/view/View;

    .line 48
    .line 49
    .line 50
    move-result-object v3

    .line 51
    if-eqz v3, :cond_2

    .line 52
    .line 53
    invoke-virtual {p0, v3}, Lei0;->isContentView(Landroid/view/View;)Z

    .line 54
    .line 55
    .line 56
    move-result v3

    .line 57
    if-eqz v3, :cond_2

    .line 58
    .line 59
    iget v3, p0, Lei0;->mInitialMotionX:F

    .line 60
    .line 61
    sub-float/2addr v0, v3

    .line 62
    iget v3, p0, Lei0;->mInitialMotionY:F

    .line 63
    .line 64
    sub-float/2addr p1, v3

    .line 65
    iget-object v3, p0, Lei0;->mLeftDragger:Lx63;

    .line 66
    .line 67
    iget v3, v3, Lx63;->b:I

    .line 68
    .line 69
    mul-float/2addr v0, v0

    .line 70
    mul-float/2addr p1, p1

    .line 71
    add-float/2addr p1, v0

    .line 72
    mul-int/2addr v3, v3

    .line 73
    int-to-float v0, v3

    .line 74
    cmpg-float p1, p1, v0

    .line 75
    .line 76
    if-gez p1, :cond_2

    .line 77
    .line 78
    invoke-virtual {p0}, Lei0;->findOpenDrawer()Landroid/view/View;

    .line 79
    .line 80
    .line 81
    move-result-object p1

    .line 82
    if-eqz p1, :cond_2

    .line 83
    .line 84
    invoke-virtual {p0, p1}, Lei0;->getDrawerLockMode(Landroid/view/View;)I

    .line 85
    .line 86
    .line 87
    move-result p1

    .line 88
    const/4 v0, 0x2

    .line 89
    if-eq p1, v0, :cond_2

    .line 90
    .line 91
    move p1, v1

    .line 92
    goto :goto_0

    .line 93
    :cond_2
    move p1, v2

    .line 94
    :goto_0
    invoke-virtual {p0, p1}, Lei0;->closeDrawers(Z)V

    .line 95
    .line 96
    .line 97
    iput-boolean v1, p0, Lei0;->mDisallowInterceptRequested:Z

    .line 98
    .line 99
    return v2

    .line 100
    :cond_3
    invoke-virtual {p1}, Landroid/view/MotionEvent;->getX()F

    .line 101
    .line 102
    .line 103
    move-result v0

    .line 104
    invoke-virtual {p1}, Landroid/view/MotionEvent;->getY()F

    .line 105
    .line 106
    .line 107
    move-result p1

    .line 108
    iput v0, p0, Lei0;->mInitialMotionX:F

    .line 109
    .line 110
    iput p1, p0, Lei0;->mInitialMotionY:F

    .line 111
    .line 112
    iput-boolean v1, p0, Lei0;->mDisallowInterceptRequested:Z

    .line 113
    .line 114
    iput-boolean v1, p0, Lei0;->mChildrenCanceledTouch:Z

    .line 115
    .line 116
    return v2
.end method

.method public openDrawer(I)V
    .locals 1

    const/4 v0, 0x1

    .line 97
    invoke-virtual {p0, p1, v0}, Lei0;->openDrawer(IZ)V

    return-void
.end method

.method public openDrawer(IZ)V
    .locals 1

    .line 98
    invoke-virtual {p0, p1}, Lei0;->findDrawerWithGravity(I)Landroid/view/View;

    move-result-object v0

    if-eqz v0, :cond_0

    .line 99
    invoke-virtual {p0, v0, p2}, Lei0;->openDrawer(Landroid/view/View;Z)V

    return-void

    .line 100
    :cond_0
    const-string p0, "No drawer view found with gravity "

    .line 101
    invoke-static {p1}, Lei0;->gravityToString(I)Ljava/lang/String;

    move-result-object p1

    invoke-static {p1, p0}, Lkk;->g(Ljava/lang/Object;Ljava/lang/String;)V

    return-void
.end method

.method public openDrawer(Landroid/view/View;)V
    .locals 1

    const/4 v0, 0x1

    .line 96
    invoke-virtual {p0, p1, v0}, Lei0;->openDrawer(Landroid/view/View;Z)V

    return-void
.end method

.method public openDrawer(Landroid/view/View;Z)V
    .locals 3

    .line 1
    invoke-virtual {p0, p1}, Lei0;->isDrawerView(Landroid/view/View;)Z

    .line 2
    .line 3
    .line 4
    move-result v0

    .line 5
    if-eqz v0, :cond_3

    .line 6
    .line 7
    invoke-virtual {p1}, Landroid/view/View;->getLayoutParams()Landroid/view/ViewGroup$LayoutParams;

    .line 8
    .line 9
    .line 10
    move-result-object v0

    .line 11
    check-cast v0, Lbi0;

    .line 12
    .line 13
    iget-boolean v1, p0, Lei0;->mFirstLayout:Z

    .line 14
    .line 15
    const/high16 v2, 0x3f800000    # 1.0f

    .line 16
    .line 17
    if-eqz v1, :cond_0

    .line 18
    .line 19
    iput v2, v0, Lbi0;->b:F

    .line 20
    .line 21
    const/4 p2, 0x1

    .line 22
    iput p2, v0, Lbi0;->d:I

    .line 23
    .line 24
    invoke-virtual {p0, p1, p2}, Lei0;->c(Landroid/view/View;Z)V

    .line 25
    .line 26
    .line 27
    goto :goto_0

    .line 28
    :cond_0
    const/4 v1, 0x0

    .line 29
    if-eqz p2, :cond_2

    .line 30
    .line 31
    iget p2, v0, Lbi0;->d:I

    .line 32
    .line 33
    or-int/lit8 p2, p2, 0x2

    .line 34
    .line 35
    iput p2, v0, Lbi0;->d:I

    .line 36
    .line 37
    const/4 p2, 0x3

    .line 38
    invoke-virtual {p0, p1, p2}, Lei0;->checkDrawerViewAbsoluteGravity(Landroid/view/View;I)Z

    .line 39
    .line 40
    .line 41
    move-result p2

    .line 42
    if-eqz p2, :cond_1

    .line 43
    .line 44
    iget-object p2, p0, Lei0;->mLeftDragger:Lx63;

    .line 45
    .line 46
    invoke-virtual {p1}, Landroid/view/View;->getTop()I

    .line 47
    .line 48
    .line 49
    move-result v0

    .line 50
    invoke-virtual {p2, p1, v1, v0}, Lx63;->s(Landroid/view/View;II)Z

    .line 51
    .line 52
    .line 53
    goto :goto_0

    .line 54
    :cond_1
    iget-object p2, p0, Lei0;->mRightDragger:Lx63;

    .line 55
    .line 56
    invoke-virtual {p0}, Landroid/view/View;->getWidth()I

    .line 57
    .line 58
    .line 59
    move-result v0

    .line 60
    invoke-virtual {p1}, Landroid/view/View;->getWidth()I

    .line 61
    .line 62
    .line 63
    move-result v1

    .line 64
    sub-int/2addr v0, v1

    .line 65
    invoke-virtual {p1}, Landroid/view/View;->getTop()I

    .line 66
    .line 67
    .line 68
    move-result v1

    .line 69
    invoke-virtual {p2, p1, v0, v1}, Lx63;->s(Landroid/view/View;II)Z

    .line 70
    .line 71
    .line 72
    goto :goto_0

    .line 73
    :cond_2
    invoke-virtual {p0, p1, v2}, Lei0;->moveDrawerToOffset(Landroid/view/View;F)V

    .line 74
    .line 75
    .line 76
    iget p2, v0, Lbi0;->a:I

    .line 77
    .line 78
    invoke-virtual {p0, p2, v1, p1}, Lei0;->updateDrawerState(IILandroid/view/View;)V

    .line 79
    .line 80
    .line 81
    invoke-virtual {p1, v1}, Landroid/view/View;->setVisibility(I)V

    .line 82
    .line 83
    .line 84
    :goto_0
    invoke-virtual {p0}, Landroid/view/View;->invalidate()V

    .line 85
    .line 86
    .line 87
    return-void

    .line 88
    :cond_3
    const-string p0, "View "

    .line 89
    .line 90
    const-string p2, " is not a sliding drawer"

    .line 91
    .line 92
    invoke-static {p1, p2, p0}, Lp42;->n(Ljava/lang/Object;Ljava/lang/Object;Ljava/lang/String;)V

    .line 93
    .line 94
    .line 95
    return-void
.end method

.method public removeDrawerListener(Lai0;)V
    .locals 0

    .line 1
    if-eqz p1, :cond_0

    .line 2
    .line 3
    iget-object p0, p0, Lei0;->mListeners:Ljava/util/List;

    .line 4
    .line 5
    if-nez p0, :cond_1

    .line 6
    .line 7
    :cond_0
    return-void

    .line 8
    :cond_1
    invoke-interface {p0, p1}, Ljava/util/List;->remove(Ljava/lang/Object;)Z

    .line 9
    .line 10
    .line 11
    return-void
.end method

.method public requestDisallowInterceptTouchEvent(Z)V
    .locals 0

    .line 1
    invoke-super {p0, p1}, Landroid/view/ViewGroup;->requestDisallowInterceptTouchEvent(Z)V

    .line 2
    .line 3
    .line 4
    iput-boolean p1, p0, Lei0;->mDisallowInterceptRequested:Z

    .line 5
    .line 6
    if-eqz p1, :cond_0

    .line 7
    .line 8
    const/4 p1, 0x1

    .line 9
    invoke-virtual {p0, p1}, Lei0;->closeDrawers(Z)V

    .line 10
    .line 11
    .line 12
    :cond_0
    return-void
.end method

.method public requestLayout()V
    .locals 1

    .line 1
    iget-boolean v0, p0, Lei0;->mInLayout:Z

    .line 2
    .line 3
    if-nez v0, :cond_0

    .line 4
    .line 5
    invoke-super {p0}, Landroid/view/View;->requestLayout()V

    .line 6
    .line 7
    .line 8
    :cond_0
    return-void
.end method

.method public setChildInsets(Ljava/lang/Object;Z)V
    .locals 0

    .line 1
    iput-object p1, p0, Lei0;->mLastInsets:Ljava/lang/Object;

    .line 2
    .line 3
    iput-boolean p2, p0, Lei0;->mDrawStatusBarBackground:Z

    .line 4
    .line 5
    if-nez p2, :cond_0

    .line 6
    .line 7
    invoke-virtual {p0}, Landroid/view/View;->getBackground()Landroid/graphics/drawable/Drawable;

    .line 8
    .line 9
    .line 10
    move-result-object p1

    .line 11
    if-nez p1, :cond_0

    .line 12
    .line 13
    const/4 p1, 0x1

    .line 14
    goto :goto_0

    .line 15
    :cond_0
    const/4 p1, 0x0

    .line 16
    :goto_0
    invoke-virtual {p0, p1}, Landroid/view/View;->setWillNotDraw(Z)V

    .line 17
    .line 18
    .line 19
    invoke-virtual {p0}, Lei0;->requestLayout()V

    .line 20
    .line 21
    .line 22
    return-void
.end method

.method public setDrawerElevation(F)V
    .locals 3

    .line 1
    iput p1, p0, Lei0;->mDrawerElevation:F

    .line 2
    .line 3
    const/4 p1, 0x0

    .line 4
    :goto_0
    invoke-virtual {p0}, Landroid/view/ViewGroup;->getChildCount()I

    .line 5
    .line 6
    .line 7
    move-result v0

    .line 8
    if-ge p1, v0, :cond_1

    .line 9
    .line 10
    invoke-virtual {p0, p1}, Landroid/view/ViewGroup;->getChildAt(I)Landroid/view/View;

    .line 11
    .line 12
    .line 13
    move-result-object v0

    .line 14
    invoke-virtual {p0, v0}, Lei0;->isDrawerView(Landroid/view/View;)Z

    .line 15
    .line 16
    .line 17
    move-result v1

    .line 18
    if-eqz v1, :cond_0

    .line 19
    .line 20
    iget v1, p0, Lei0;->mDrawerElevation:F

    .line 21
    .line 22
    sget-object v2, Lu63;->a:Ljava/util/WeakHashMap;

    .line 23
    .line 24
    invoke-virtual {v0, v1}, Landroid/view/View;->setElevation(F)V

    .line 25
    .line 26
    .line 27
    :cond_0
    add-int/lit8 p1, p1, 0x1

    .line 28
    .line 29
    goto :goto_0

    .line 30
    :cond_1
    return-void
.end method

.method public setDrawerListener(Lai0;)V
    .locals 1
    .annotation runtime Ljava/lang/Deprecated;
    .end annotation

    .line 1
    iget-object v0, p0, Lei0;->mListener:Lai0;

    .line 2
    .line 3
    if-eqz v0, :cond_0

    .line 4
    .line 5
    invoke-virtual {p0, v0}, Lei0;->removeDrawerListener(Lai0;)V

    .line 6
    .line 7
    .line 8
    :cond_0
    if-eqz p1, :cond_1

    .line 9
    .line 10
    invoke-virtual {p0, p1}, Lei0;->addDrawerListener(Lai0;)V

    .line 11
    .line 12
    .line 13
    :cond_1
    iput-object p1, p0, Lei0;->mListener:Lai0;

    .line 14
    .line 15
    return-void
.end method

.method public setDrawerLockMode(I)V
    .locals 1

    const/4 v0, 0x3

    .line 76
    invoke-virtual {p0, p1, v0}, Lei0;->setDrawerLockMode(II)V

    const/4 v0, 0x5

    .line 77
    invoke-virtual {p0, p1, v0}, Lei0;->setDrawerLockMode(II)V

    return-void
.end method

.method public setDrawerLockMode(II)V
    .locals 3

    .line 1
    sget-object v0, Lu63;->a:Ljava/util/WeakHashMap;

    .line 2
    .line 3
    invoke-virtual {p0}, Landroid/view/View;->getLayoutDirection()I

    .line 4
    .line 5
    .line 6
    move-result v0

    .line 7
    invoke-static {p2, v0}, Landroid/view/Gravity;->getAbsoluteGravity(II)I

    .line 8
    .line 9
    .line 10
    move-result v0

    .line 11
    const/4 v1, 0x3

    .line 12
    if-eq p2, v1, :cond_2

    .line 13
    .line 14
    const/4 v2, 0x5

    .line 15
    if-eq p2, v2, :cond_1

    .line 16
    .line 17
    const v2, 0x800003

    .line 18
    .line 19
    .line 20
    if-eq p2, v2, :cond_0

    .line 21
    .line 22
    const v2, 0x800005

    .line 23
    .line 24
    .line 25
    if-ne p2, v2, :cond_3

    .line 26
    .line 27
    iput p1, p0, Lei0;->mLockModeEnd:I

    .line 28
    .line 29
    goto :goto_0

    .line 30
    :cond_0
    iput p1, p0, Lei0;->mLockModeStart:I

    .line 31
    .line 32
    goto :goto_0

    .line 33
    :cond_1
    iput p1, p0, Lei0;->mLockModeRight:I

    .line 34
    .line 35
    goto :goto_0

    .line 36
    :cond_2
    iput p1, p0, Lei0;->mLockModeLeft:I

    .line 37
    .line 38
    :cond_3
    :goto_0
    if-eqz p1, :cond_5

    .line 39
    .line 40
    if-ne v0, v1, :cond_4

    .line 41
    .line 42
    iget-object p2, p0, Lei0;->mLeftDragger:Lx63;

    .line 43
    .line 44
    goto :goto_1

    .line 45
    :cond_4
    iget-object p2, p0, Lei0;->mRightDragger:Lx63;

    .line 46
    .line 47
    :goto_1
    invoke-virtual {p2}, Lx63;->a()V

    .line 48
    .line 49
    .line 50
    :cond_5
    const/4 p2, 0x1

    .line 51
    if-eq p1, p2, :cond_6

    .line 52
    .line 53
    const/4 p2, 0x2

    .line 54
    if-ne p1, p2, :cond_7

    .line 55
    .line 56
    invoke-virtual {p0, v0}, Lei0;->findDrawerWithGravity(I)Landroid/view/View;

    .line 57
    .line 58
    .line 59
    move-result-object p1

    .line 60
    if-eqz p1, :cond_7

    .line 61
    .line 62
    invoke-virtual {p0, p1}, Lei0;->openDrawer(Landroid/view/View;)V

    .line 63
    .line 64
    .line 65
    return-void

    .line 66
    :cond_6
    invoke-virtual {p0, v0}, Lei0;->findDrawerWithGravity(I)Landroid/view/View;

    .line 67
    .line 68
    .line 69
    move-result-object p1

    .line 70
    if-eqz p1, :cond_7

    .line 71
    .line 72
    invoke-virtual {p0, p1}, Lei0;->closeDrawer(Landroid/view/View;)V

    .line 73
    .line 74
    .line 75
    :cond_7
    return-void
.end method

.method public setDrawerLockMode(ILandroid/view/View;)V
    .locals 1

    .line 78
    invoke-virtual {p0, p2}, Lei0;->isDrawerView(Landroid/view/View;)Z

    move-result v0

    if-eqz v0, :cond_0

    .line 79
    invoke-virtual {p2}, Landroid/view/View;->getLayoutParams()Landroid/view/ViewGroup$LayoutParams;

    move-result-object p2

    check-cast p2, Lbi0;

    iget p2, p2, Lbi0;->a:I

    .line 80
    invoke-virtual {p0, p1, p2}, Lei0;->setDrawerLockMode(II)V

    return-void

    .line 81
    :cond_0
    const-string p0, "View "

    const-string p1, " is not a drawer with appropriate layout_gravity"

    invoke-static {p2, p1, p0}, Lp42;->n(Ljava/lang/Object;Ljava/lang/Object;Ljava/lang/String;)V

    return-void
.end method

.method public setDrawerShadow(II)V
    .locals 1

    .line 46
    invoke-virtual {p0}, Landroid/view/View;->getContext()Landroid/content/Context;

    move-result-object v0

    .line 47
    invoke-virtual {v0, p1}, Landroid/content/Context;->getDrawable(I)Landroid/graphics/drawable/Drawable;

    move-result-object p1

    .line 48
    invoke-virtual {p0, p1, p2}, Lei0;->setDrawerShadow(Landroid/graphics/drawable/Drawable;I)V

    return-void
.end method

.method public setDrawerShadow(Landroid/graphics/drawable/Drawable;I)V
    .locals 2

    .line 1
    sget-boolean v0, Lei0;->SET_DRAWER_SHADOW_FROM_ELEVATION:Z

    .line 2
    .line 3
    if-nez v0, :cond_3

    .line 4
    .line 5
    const v0, 0x800003

    .line 6
    .line 7
    .line 8
    and-int v1, p2, v0

    .line 9
    .line 10
    if-ne v1, v0, :cond_0

    .line 11
    .line 12
    iput-object p1, p0, Lei0;->mShadowStart:Landroid/graphics/drawable/Drawable;

    .line 13
    .line 14
    goto :goto_0

    .line 15
    :cond_0
    const v0, 0x800005

    .line 16
    .line 17
    .line 18
    and-int v1, p2, v0

    .line 19
    .line 20
    if-ne v1, v0, :cond_1

    .line 21
    .line 22
    iput-object p1, p0, Lei0;->mShadowEnd:Landroid/graphics/drawable/Drawable;

    .line 23
    .line 24
    goto :goto_0

    .line 25
    :cond_1
    and-int/lit8 v0, p2, 0x3

    .line 26
    .line 27
    const/4 v1, 0x3

    .line 28
    if-ne v0, v1, :cond_2

    .line 29
    .line 30
    iput-object p1, p0, Lei0;->mShadowLeft:Landroid/graphics/drawable/Drawable;

    .line 31
    .line 32
    goto :goto_0

    .line 33
    :cond_2
    const/4 v0, 0x5

    .line 34
    and-int/2addr p2, v0

    .line 35
    if-ne p2, v0, :cond_3

    .line 36
    .line 37
    iput-object p1, p0, Lei0;->mShadowRight:Landroid/graphics/drawable/Drawable;

    .line 38
    .line 39
    :goto_0
    invoke-virtual {p0}, Lei0;->b()V

    .line 40
    .line 41
    .line 42
    invoke-virtual {p0}, Landroid/view/View;->invalidate()V

    .line 43
    .line 44
    .line 45
    :cond_3
    return-void
.end method

.method public setDrawerTitle(ILjava/lang/CharSequence;)V
    .locals 1

    .line 1
    sget-object v0, Lu63;->a:Ljava/util/WeakHashMap;

    .line 2
    .line 3
    invoke-virtual {p0}, Landroid/view/View;->getLayoutDirection()I

    .line 4
    .line 5
    .line 6
    move-result v0

    .line 7
    invoke-static {p1, v0}, Landroid/view/Gravity;->getAbsoluteGravity(II)I

    .line 8
    .line 9
    .line 10
    move-result p1

    .line 11
    const/4 v0, 0x3

    .line 12
    if-ne p1, v0, :cond_0

    .line 13
    .line 14
    iput-object p2, p0, Lei0;->mTitleLeft:Ljava/lang/CharSequence;

    .line 15
    .line 16
    return-void

    .line 17
    :cond_0
    const/4 v0, 0x5

    .line 18
    if-ne p1, v0, :cond_1

    .line 19
    .line 20
    iput-object p2, p0, Lei0;->mTitleRight:Ljava/lang/CharSequence;

    .line 21
    .line 22
    :cond_1
    return-void
.end method

.method public setDrawerViewOffset(Landroid/view/View;F)V
    .locals 2

    .line 1
    invoke-virtual {p1}, Landroid/view/View;->getLayoutParams()Landroid/view/ViewGroup$LayoutParams;

    .line 2
    .line 3
    .line 4
    move-result-object v0

    .line 5
    check-cast v0, Lbi0;

    .line 6
    .line 7
    iget v1, v0, Lbi0;->b:F

    .line 8
    .line 9
    cmpl-float v1, p2, v1

    .line 10
    .line 11
    if-nez v1, :cond_0

    .line 12
    .line 13
    return-void

    .line 14
    :cond_0
    iput p2, v0, Lbi0;->b:F

    .line 15
    .line 16
    invoke-virtual {p0, p1, p2}, Lei0;->dispatchOnDrawerSlide(Landroid/view/View;F)V

    .line 17
    .line 18
    .line 19
    return-void
.end method

.method public setScrimColor(I)V
    .locals 0

    .line 1
    iput p1, p0, Lei0;->mScrimColor:I

    .line 2
    .line 3
    invoke-virtual {p0}, Landroid/view/View;->invalidate()V

    .line 4
    .line 5
    .line 6
    return-void
.end method

.method public setStatusBarBackground(I)V
    .locals 1

    .line 1
    if-eqz p1, :cond_0

    .line 2
    .line 3
    invoke-virtual {p0}, Landroid/view/View;->getContext()Landroid/content/Context;

    .line 4
    .line 5
    .line 6
    move-result-object v0

    .line 7
    invoke-virtual {v0, p1}, Landroid/content/Context;->getDrawable(I)Landroid/graphics/drawable/Drawable;

    .line 8
    .line 9
    .line 10
    move-result-object p1

    .line 11
    goto :goto_0

    .line 12
    :cond_0
    const/4 p1, 0x0

    .line 13
    :goto_0
    iput-object p1, p0, Lei0;->mStatusBarBackground:Landroid/graphics/drawable/Drawable;

    .line 14
    .line 15
    invoke-virtual {p0}, Landroid/view/View;->invalidate()V

    .line 16
    .line 17
    .line 18
    return-void
.end method

.method public setStatusBarBackground(Landroid/graphics/drawable/Drawable;)V
    .locals 0

    .line 19
    iput-object p1, p0, Lei0;->mStatusBarBackground:Landroid/graphics/drawable/Drawable;

    .line 20
    invoke-virtual {p0}, Landroid/view/View;->invalidate()V

    return-void
.end method

.method public setStatusBarBackgroundColor(I)V
    .locals 1

    .line 1
    new-instance v0, Landroid/graphics/drawable/ColorDrawable;

    .line 2
    .line 3
    invoke-direct {v0, p1}, Landroid/graphics/drawable/ColorDrawable;-><init>(I)V

    .line 4
    .line 5
    .line 6
    iput-object v0, p0, Lei0;->mStatusBarBackground:Landroid/graphics/drawable/Drawable;

    .line 7
    .line 8
    invoke-virtual {p0}, Landroid/view/View;->invalidate()V

    .line 9
    .line 10
    .line 11
    return-void
.end method

.method public updateDrawerState(IILandroid/view/View;)V
    .locals 3

    .line 1
    iget-object p1, p0, Lei0;->mLeftDragger:Lx63;

    .line 2
    .line 3
    iget-byte p1, p1, Lx63;->a:B

    .line 4
    .line 5
    iget-object v0, p0, Lei0;->mRightDragger:Lx63;

    .line 6
    .line 7
    iget-byte v0, v0, Lx63;->a:B

    .line 8
    .line 9
    const/4 v1, 0x1

    .line 10
    if-eq p1, v1, :cond_0

    .line 11
    .line 12
    if-eq v0, v1, :cond_0

    .line 13
    .line 14
    const/4 v2, 0x2

    .line 15
    if-eq p1, v2, :cond_1

    .line 16
    .line 17
    if-eq v0, v2, :cond_1

    .line 18
    .line 19
    const/4 v2, 0x0

    .line 20
    goto :goto_0

    .line 21
    :cond_0
    move v2, v1

    .line 22
    :cond_1
    :goto_0
    if-eqz p3, :cond_3

    .line 23
    .line 24
    if-nez p2, :cond_3

    .line 25
    .line 26
    invoke-virtual {p3}, Landroid/view/View;->getLayoutParams()Landroid/view/ViewGroup$LayoutParams;

    .line 27
    .line 28
    .line 29
    move-result-object p1

    .line 30
    check-cast p1, Lbi0;

    .line 31
    .line 32
    iget p1, p1, Lbi0;->b:F

    .line 33
    .line 34
    const/4 p2, 0x0

    .line 35
    cmpl-float p2, p1, p2

    .line 36
    .line 37
    if-nez p2, :cond_2

    .line 38
    .line 39
    invoke-virtual {p0, p3}, Lei0;->dispatchOnDrawerClosed(Landroid/view/View;)V

    .line 40
    .line 41
    .line 42
    goto :goto_1

    .line 43
    :cond_2
    const/high16 p2, 0x3f800000    # 1.0f

    .line 44
    .line 45
    cmpl-float p1, p1, p2

    .line 46
    .line 47
    if-nez p1, :cond_3

    .line 48
    .line 49
    invoke-virtual {p0, p3}, Lei0;->dispatchOnDrawerOpened(Landroid/view/View;)V

    .line 50
    .line 51
    .line 52
    :cond_3
    :goto_1
    iget p1, p0, Lei0;->mDrawerState:I

    .line 53
    .line 54
    if-eq v2, p1, :cond_4

    .line 55
    .line 56
    iput v2, p0, Lei0;->mDrawerState:I

    .line 57
    .line 58
    iget-object p1, p0, Lei0;->mListeners:Ljava/util/List;

    .line 59
    .line 60
    if-eqz p1, :cond_4

    .line 61
    .line 62
    invoke-interface {p1}, Ljava/util/List;->size()I

    .line 63
    .line 64
    .line 65
    move-result p1

    .line 66
    sub-int/2addr p1, v1

    .line 67
    :goto_2
    if-ltz p1, :cond_4

    .line 68
    .line 69
    iget-object p2, p0, Lei0;->mListeners:Ljava/util/List;

    .line 70
    .line 71
    invoke-interface {p2, p1}, Ljava/util/List;->get(I)Ljava/lang/Object;

    .line 72
    .line 73
    .line 74
    move-result-object p2

    .line 75
    check-cast p2, Lai0;

    .line 76
    .line 77
    invoke-interface {p2, v2}, Lai0;->onDrawerStateChanged(I)V

    .line 78
    .line 79
    .line 80
    add-int/lit8 p1, p1, -0x1

    .line 81
    .line 82
    goto :goto_2

    .line 83
    :cond_4
    return-void
.end method
