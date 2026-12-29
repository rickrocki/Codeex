.class public final Lcom/facebook/react/views/view/WindowUtilKt;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# static fields
.field private static final DarkNavigationBarColor:I = -0x7fe4e4e5

.field private static final LightNavigationBarColor:I = -0x19000001

.field private static isEdgeToEdgeFeatureFlagOn:Z


# direct methods
.method public static synthetic a(Landroid/view/View;Landroid/view/WindowInsets;)Landroid/view/WindowInsets;
    .locals 0

    .line 1
    invoke-static {p0, p1}, Lcom/facebook/react/views/view/WindowUtilKt;->setStatusBarTranslucency$lambda$0(Landroid/view/View;Landroid/view/WindowInsets;)Landroid/view/WindowInsets;

    .line 2
    .line 3
    .line 4
    move-result-object p0

    .line 5
    return-object p0
.end method

.method public static final disableEdgeToEdge(Landroid/view/Window;)V
    .locals 1

    .line 1
    invoke-virtual {p0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    const/4 v0, 0x1

    .line 5
    invoke-static {p0, v0}, Lsz3;->b(Landroid/view/Window;Z)V

    .line 6
    .line 7
    .line 8
    return-void
.end method

.method public static final enableEdgeToEdge(Landroid/view/Window;)V
    .locals 8

    .line 1
    invoke-virtual {p0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    const/4 v0, 0x0

    .line 5
    invoke-static {p0, v0}, Lsz3;->b(Landroid/view/Window;Z)V

    .line 6
    .line 7
    .line 8
    invoke-virtual {p0}, Landroid/view/Window;->getDecorView()Landroid/view/View;

    .line 9
    .line 10
    .line 11
    move-result-object v1

    .line 12
    new-instance v2, Lnu0;

    .line 13
    .line 14
    invoke-direct {v2, v1}, Lnu0;-><init>(Landroid/view/View;)V

    .line 15
    .line 16
    .line 17
    sget v1, Landroid/os/Build$VERSION;->SDK_INT:I

    .line 18
    .line 19
    const/16 v3, 0x23

    .line 20
    .line 21
    const/16 v4, 0x1a

    .line 22
    .line 23
    const/16 v5, 0x1e

    .line 24
    .line 25
    if-lt v1, v3, :cond_0

    .line 26
    .line 27
    new-instance v1, Llb3;

    .line 28
    .line 29
    invoke-direct {v1, p0, v2}, Lkb3;-><init>(Landroid/view/Window;Lnu0;)V

    .line 30
    .line 31
    .line 32
    goto :goto_0

    .line 33
    :cond_0
    if-lt v1, v5, :cond_1

    .line 34
    .line 35
    new-instance v1, Lkb3;

    .line 36
    .line 37
    invoke-direct {v1, p0, v2}, Lkb3;-><init>(Landroid/view/Window;Lnu0;)V

    .line 38
    .line 39
    .line 40
    goto :goto_0

    .line 41
    :cond_1
    if-lt v1, v4, :cond_2

    .line 42
    .line 43
    new-instance v1, Ljb3;

    .line 44
    .line 45
    invoke-direct {v1, p0, v2}, Lib3;-><init>(Landroid/view/Window;Lnu0;)V

    .line 46
    .line 47
    .line 48
    goto :goto_0

    .line 49
    :cond_2
    new-instance v1, Lib3;

    .line 50
    .line 51
    invoke-direct {v1, p0, v2}, Lib3;-><init>(Landroid/view/Window;Lnu0;)V

    .line 52
    .line 53
    .line 54
    :goto_0
    invoke-virtual {p0}, Landroid/view/Window;->getContext()Landroid/content/Context;

    .line 55
    .line 56
    .line 57
    move-result-object v2

    .line 58
    invoke-virtual {v2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 59
    .line 60
    .line 61
    invoke-static {v2}, Lcom/facebook/react/views/common/UiModeUtils;->isDarkMode(Landroid/content/Context;)Z

    .line 62
    .line 63
    .line 64
    move-result v2

    .line 65
    invoke-virtual {p0, v0}, Landroid/view/Window;->setStatusBarColor(I)V

    .line 66
    .line 67
    .line 68
    sget v3, Landroid/os/Build$VERSION;->SDK_INT:I

    .line 69
    .line 70
    const/16 v6, 0x1d

    .line 71
    .line 72
    const/4 v7, 0x1

    .line 73
    if-lt v3, v6, :cond_3

    .line 74
    .line 75
    invoke-virtual {p0, v0}, Landroid/view/Window;->setNavigationBarColor(I)V

    .line 76
    .line 77
    .line 78
    const v4, 0x1010605

    .line 79
    .line 80
    .line 81
    filled-new-array {v4}, [I

    .line 82
    .line 83
    .line 84
    move-result-object v4

    .line 85
    invoke-virtual {p0}, Landroid/view/Window;->getContext()Landroid/content/Context;

    .line 86
    .line 87
    .line 88
    move-result-object v6

    .line 89
    invoke-virtual {v6}, Landroid/content/Context;->getTheme()Landroid/content/res/Resources$Theme;

    .line 90
    .line 91
    .line 92
    move-result-object v6

    .line 93
    invoke-virtual {v6, v4}, Landroid/content/res/Resources$Theme;->obtainStyledAttributes([I)Landroid/content/res/TypedArray;

    .line 94
    .line 95
    .line 96
    move-result-object v4

    .line 97
    invoke-virtual {v4}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 98
    .line 99
    .line 100
    :try_start_0
    invoke-virtual {v4, v0, v7}, Landroid/content/res/TypedArray;->getBoolean(IZ)Z

    .line 101
    .line 102
    .line 103
    move-result v0
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    .line 104
    invoke-virtual {v4}, Landroid/content/res/TypedArray;->recycle()V

    .line 105
    .line 106
    .line 107
    invoke-static {p0}, Lna3;->e(Landroid/view/Window;)V

    .line 108
    .line 109
    .line 110
    invoke-static {p0, v0}, Lna3;->f(Landroid/view/Window;Z)V

    .line 111
    .line 112
    .line 113
    if-eqz v0, :cond_6

    .line 114
    .line 115
    xor-int/2addr v2, v7

    .line 116
    invoke-virtual {v1, v2}, Lyz3;->c(Z)V

    .line 117
    .line 118
    .line 119
    goto :goto_2

    .line 120
    :catchall_0
    move-exception p0

    .line 121
    invoke-virtual {v4}, Landroid/content/res/TypedArray;->recycle()V

    .line 122
    .line 123
    .line 124
    throw p0

    .line 125
    :cond_3
    if-lt v3, v4, :cond_4

    .line 126
    .line 127
    if-nez v2, :cond_4

    .line 128
    .line 129
    move v0, v7

    .line 130
    :cond_4
    if-eqz v0, :cond_5

    .line 131
    .line 132
    sget v2, Lcom/facebook/react/views/view/WindowUtilKt;->LightNavigationBarColor:I

    .line 133
    .line 134
    goto :goto_1

    .line 135
    :cond_5
    sget v2, Lcom/facebook/react/views/view/WindowUtilKt;->DarkNavigationBarColor:I

    .line 136
    .line 137
    :goto_1
    invoke-virtual {p0, v2}, Landroid/view/Window;->setNavigationBarColor(I)V

    .line 138
    .line 139
    .line 140
    invoke-virtual {v1, v0}, Lyz3;->c(Z)V

    .line 141
    .line 142
    .line 143
    :cond_6
    :goto_2
    const/16 v0, 0x1c

    .line 144
    .line 145
    if-lt v3, v0, :cond_8

    .line 146
    .line 147
    invoke-virtual {p0}, Landroid/view/Window;->getAttributes()Landroid/view/WindowManager$LayoutParams;

    .line 148
    .line 149
    .line 150
    move-result-object p0

    .line 151
    if-lt v3, v5, :cond_7

    .line 152
    .line 153
    const/4 v7, 0x3

    .line 154
    :cond_7
    invoke-static {p0, v7}, Lyv2;->f(Landroid/view/WindowManager$LayoutParams;I)V

    .line 155
    .line 156
    .line 157
    :cond_8
    return-void
.end method

.method public static final getDarkNavigationBarColor()I
    .locals 1

    .line 1
    sget v0, Lcom/facebook/react/views/view/WindowUtilKt;->DarkNavigationBarColor:I

    .line 2
    .line 3
    return v0
.end method

.method public static final getLightNavigationBarColor()I
    .locals 1

    .line 1
    sget v0, Lcom/facebook/react/views/view/WindowUtilKt;->LightNavigationBarColor:I

    .line 2
    .line 3
    return v0
.end method

.method public static final isEdgeToEdgeFeatureFlagOn()Z
    .locals 1

    .line 1
    sget-boolean v0, Lcom/facebook/react/views/view/WindowUtilKt;->isEdgeToEdgeFeatureFlagOn:Z

    .line 2
    .line 3
    return v0
.end method

.method public static final setEdgeToEdgeFeatureFlagOn()V
    .locals 1

    .line 1
    const/4 v0, 0x1

    .line 2
    sput-boolean v0, Lcom/facebook/react/views/view/WindowUtilKt;->isEdgeToEdgeFeatureFlagOn:Z

    .line 3
    .line 4
    return-void
.end method

.method public static final setEdgeToEdgeFeatureFlagOn(Z)V
    .locals 0

    .line 5
    sput-boolean p0, Lcom/facebook/react/views/view/WindowUtilKt;->isEdgeToEdgeFeatureFlagOn:Z

    return-void
.end method

.method public static final setStatusBarStyle(Landroid/view/Window;Ljava/lang/String;)V
    .locals 3

    .line 1
    invoke-virtual {p0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    sget v0, Landroid/os/Build$VERSION;->SDK_INT:I

    .line 5
    .line 6
    const/16 v1, 0x1e

    .line 7
    .line 8
    const-string v2, "dark-content"

    .line 9
    .line 10
    if-le v0, v1, :cond_2

    .line 11
    .line 12
    invoke-virtual {v2, p1}, Ljava/lang/Object;->equals(Ljava/lang/Object;)Z

    .line 13
    .line 14
    .line 15
    move-result p1

    .line 16
    if-eqz p1, :cond_0

    .line 17
    .line 18
    invoke-static {p0}, Leb3;->i(Landroid/view/Window;)Landroid/view/WindowInsetsController;

    .line 19
    .line 20
    .line 21
    move-result-object p0

    .line 22
    if-eqz p0, :cond_1

    .line 23
    .line 24
    invoke-static {p0}, Leb3;->m(Landroid/view/WindowInsetsController;)V

    .line 25
    .line 26
    .line 27
    return-void

    .line 28
    :cond_0
    invoke-static {p0}, Leb3;->i(Landroid/view/Window;)Landroid/view/WindowInsetsController;

    .line 29
    .line 30
    .line 31
    move-result-object p0

    .line 32
    if-eqz p0, :cond_1

    .line 33
    .line 34
    invoke-static {p0}, Leb3;->o(Landroid/view/WindowInsetsController;)V

    .line 35
    .line 36
    .line 37
    :cond_1
    return-void

    .line 38
    :cond_2
    invoke-virtual {p0}, Landroid/view/Window;->getDecorView()Landroid/view/View;

    .line 39
    .line 40
    .line 41
    move-result-object v0

    .line 42
    invoke-virtual {v0}, Landroid/view/View;->getSystemUiVisibility()I

    .line 43
    .line 44
    .line 45
    move-result v0

    .line 46
    invoke-virtual {v2, p1}, Ljava/lang/Object;->equals(Ljava/lang/Object;)Z

    .line 47
    .line 48
    .line 49
    move-result p1

    .line 50
    if-eqz p1, :cond_3

    .line 51
    .line 52
    or-int/lit16 v0, v0, 0x2000

    .line 53
    .line 54
    goto :goto_0

    .line 55
    :cond_3
    and-int/lit16 v0, v0, -0x2001

    .line 56
    .line 57
    :goto_0
    invoke-virtual {p0}, Landroid/view/Window;->getDecorView()Landroid/view/View;

    .line 58
    .line 59
    .line 60
    move-result-object p0

    .line 61
    invoke-virtual {p0, v0}, Landroid/view/View;->setSystemUiVisibility(I)V

    .line 62
    .line 63
    .line 64
    return-void
.end method

.method public static final setStatusBarTranslucency(Landroid/view/Window;Z)V
    .locals 1

    .line 1
    invoke-virtual {p0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    if-eqz p1, :cond_0

    .line 5
    .line 6
    invoke-virtual {p0}, Landroid/view/Window;->getDecorView()Landroid/view/View;

    .line 7
    .line 8
    .line 9
    move-result-object p1

    .line 10
    new-instance v0, Ltb3;

    .line 11
    .line 12
    invoke-direct {v0}, Ljava/lang/Object;-><init>()V

    .line 13
    .line 14
    .line 15
    invoke-virtual {p1, v0}, Landroid/view/View;->setOnApplyWindowInsetsListener(Landroid/view/View$OnApplyWindowInsetsListener;)V

    .line 16
    .line 17
    .line 18
    goto :goto_0

    .line 19
    :cond_0
    invoke-virtual {p0}, Landroid/view/Window;->getDecorView()Landroid/view/View;

    .line 20
    .line 21
    .line 22
    move-result-object p1

    .line 23
    const/4 v0, 0x0

    .line 24
    invoke-virtual {p1, v0}, Landroid/view/View;->setOnApplyWindowInsetsListener(Landroid/view/View$OnApplyWindowInsetsListener;)V

    .line 25
    .line 26
    .line 27
    :goto_0
    invoke-virtual {p0}, Landroid/view/Window;->getDecorView()Landroid/view/View;

    .line 28
    .line 29
    .line 30
    move-result-object p0

    .line 31
    sget-object p1, Lu63;->a:Ljava/util/WeakHashMap;

    .line 32
    .line 33
    invoke-virtual {p0}, Landroid/view/View;->requestApplyInsets()V

    .line 34
    .line 35
    .line 36
    return-void
.end method

.method private static final setStatusBarTranslucency$lambda$0(Landroid/view/View;Landroid/view/WindowInsets;)Landroid/view/WindowInsets;
    .locals 3

    .line 1
    invoke-virtual {p0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 5
    .line 6
    .line 7
    invoke-virtual {p0, p1}, Landroid/view/View;->onApplyWindowInsets(Landroid/view/WindowInsets;)Landroid/view/WindowInsets;

    .line 8
    .line 9
    .line 10
    move-result-object p0

    .line 11
    invoke-virtual {p0}, Landroid/view/WindowInsets;->getSystemWindowInsetLeft()I

    .line 12
    .line 13
    .line 14
    move-result p1

    .line 15
    invoke-virtual {p0}, Landroid/view/WindowInsets;->getSystemWindowInsetRight()I

    .line 16
    .line 17
    .line 18
    move-result v0

    .line 19
    invoke-virtual {p0}, Landroid/view/WindowInsets;->getSystemWindowInsetBottom()I

    .line 20
    .line 21
    .line 22
    move-result v1

    .line 23
    const/4 v2, 0x0

    .line 24
    invoke-virtual {p0, p1, v2, v0, v1}, Landroid/view/WindowInsets;->replaceSystemWindowInsets(IIII)Landroid/view/WindowInsets;

    .line 25
    .line 26
    .line 27
    move-result-object p0

    .line 28
    return-object p0
.end method

.method public static final setStatusBarVisibility(Landroid/view/Window;Z)V
    .locals 0

    .line 1
    invoke-virtual {p0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    if-eqz p1, :cond_0

    .line 5
    .line 6
    invoke-static {p0}, Lcom/facebook/react/views/view/WindowUtilKt;->statusBarHide(Landroid/view/Window;)V

    .line 7
    .line 8
    .line 9
    return-void

    .line 10
    :cond_0
    invoke-static {p0}, Lcom/facebook/react/views/view/WindowUtilKt;->statusBarShow(Landroid/view/Window;)V

    .line 11
    .line 12
    .line 13
    return-void
.end method

.method private static final statusBarHide(Landroid/view/Window;)V
    .locals 4

    .line 1
    invoke-virtual {p0}, Landroid/view/Window;->getDecorView()Landroid/view/View;

    .line 2
    .line 3
    .line 4
    move-result-object v0

    .line 5
    invoke-virtual {v0}, Landroid/view/View;->isAttachedToWindow()Z

    .line 6
    .line 7
    .line 8
    move-result v0

    .line 9
    if-nez v0, :cond_0

    .line 10
    .line 11
    return-void

    .line 12
    :cond_0
    sget-boolean v0, Lcom/facebook/react/views/view/WindowUtilKt;->isEdgeToEdgeFeatureFlagOn:Z

    .line 13
    .line 14
    const/16 v1, 0x1e

    .line 15
    .line 16
    if-eqz v0, :cond_4

    .line 17
    .line 18
    invoke-virtual {p0}, Landroid/view/Window;->getDecorView()Landroid/view/View;

    .line 19
    .line 20
    .line 21
    move-result-object v0

    .line 22
    new-instance v2, Lnu0;

    .line 23
    .line 24
    invoke-direct {v2, v0}, Lnu0;-><init>(Landroid/view/View;)V

    .line 25
    .line 26
    .line 27
    sget v0, Landroid/os/Build$VERSION;->SDK_INT:I

    .line 28
    .line 29
    const/16 v3, 0x23

    .line 30
    .line 31
    if-lt v0, v3, :cond_1

    .line 32
    .line 33
    new-instance v0, Llb3;

    .line 34
    .line 35
    invoke-direct {v0, p0, v2}, Lkb3;-><init>(Landroid/view/Window;Lnu0;)V

    .line 36
    .line 37
    .line 38
    goto :goto_0

    .line 39
    :cond_1
    if-lt v0, v1, :cond_2

    .line 40
    .line 41
    new-instance v0, Lkb3;

    .line 42
    .line 43
    invoke-direct {v0, p0, v2}, Lkb3;-><init>(Landroid/view/Window;Lnu0;)V

    .line 44
    .line 45
    .line 46
    goto :goto_0

    .line 47
    :cond_2
    const/16 v1, 0x1a

    .line 48
    .line 49
    if-lt v0, v1, :cond_3

    .line 50
    .line 51
    new-instance v0, Ljb3;

    .line 52
    .line 53
    invoke-direct {v0, p0, v2}, Lib3;-><init>(Landroid/view/Window;Lnu0;)V

    .line 54
    .line 55
    .line 56
    goto :goto_0

    .line 57
    :cond_3
    new-instance v0, Lib3;

    .line 58
    .line 59
    invoke-direct {v0, p0, v2}, Lib3;-><init>(Landroid/view/Window;Lnu0;)V

    .line 60
    .line 61
    .line 62
    :goto_0
    invoke-virtual {v0}, Lyz3;->e()V

    .line 63
    .line 64
    .line 65
    const/4 p0, 0x1

    .line 66
    invoke-virtual {v0, p0}, Lyz3;->a(I)V

    .line 67
    .line 68
    .line 69
    return-void

    .line 70
    :cond_4
    sget v0, Landroid/os/Build$VERSION;->SDK_INT:I

    .line 71
    .line 72
    if-lt v0, v1, :cond_5

    .line 73
    .line 74
    invoke-virtual {p0}, Landroid/view/Window;->getAttributes()Landroid/view/WindowManager$LayoutParams;

    .line 75
    .line 76
    .line 77
    move-result-object v0

    .line 78
    invoke-static {v0}, Lyv2;->i(Landroid/view/WindowManager$LayoutParams;)V

    .line 79
    .line 80
    .line 81
    invoke-static {p0}, Leb3;->j(Landroid/view/Window;)V

    .line 82
    .line 83
    .line 84
    :cond_5
    const/16 v0, 0x400

    .line 85
    .line 86
    invoke-virtual {p0, v0}, Landroid/view/Window;->addFlags(I)V

    .line 87
    .line 88
    .line 89
    const/16 v0, 0x800

    .line 90
    .line 91
    invoke-virtual {p0, v0}, Landroid/view/Window;->clearFlags(I)V

    .line 92
    .line 93
    .line 94
    return-void
.end method

.method private static final statusBarShow(Landroid/view/Window;)V
    .locals 4

    .line 1
    invoke-virtual {p0}, Landroid/view/Window;->getDecorView()Landroid/view/View;

    .line 2
    .line 3
    .line 4
    move-result-object v0

    .line 5
    invoke-virtual {v0}, Landroid/view/View;->isAttachedToWindow()Z

    .line 6
    .line 7
    .line 8
    move-result v0

    .line 9
    if-nez v0, :cond_0

    .line 10
    .line 11
    return-void

    .line 12
    :cond_0
    sget-boolean v0, Lcom/facebook/react/views/view/WindowUtilKt;->isEdgeToEdgeFeatureFlagOn:Z

    .line 13
    .line 14
    const/16 v1, 0x1e

    .line 15
    .line 16
    if-eqz v0, :cond_4

    .line 17
    .line 18
    invoke-virtual {p0}, Landroid/view/Window;->getDecorView()Landroid/view/View;

    .line 19
    .line 20
    .line 21
    move-result-object v0

    .line 22
    new-instance v2, Lnu0;

    .line 23
    .line 24
    invoke-direct {v2, v0}, Lnu0;-><init>(Landroid/view/View;)V

    .line 25
    .line 26
    .line 27
    sget v0, Landroid/os/Build$VERSION;->SDK_INT:I

    .line 28
    .line 29
    const/16 v3, 0x23

    .line 30
    .line 31
    if-lt v0, v3, :cond_1

    .line 32
    .line 33
    new-instance v0, Llb3;

    .line 34
    .line 35
    invoke-direct {v0, p0, v2}, Lkb3;-><init>(Landroid/view/Window;Lnu0;)V

    .line 36
    .line 37
    .line 38
    goto :goto_0

    .line 39
    :cond_1
    if-lt v0, v1, :cond_2

    .line 40
    .line 41
    new-instance v0, Lkb3;

    .line 42
    .line 43
    invoke-direct {v0, p0, v2}, Lkb3;-><init>(Landroid/view/Window;Lnu0;)V

    .line 44
    .line 45
    .line 46
    goto :goto_0

    .line 47
    :cond_2
    const/16 v1, 0x1a

    .line 48
    .line 49
    if-lt v0, v1, :cond_3

    .line 50
    .line 51
    new-instance v0, Ljb3;

    .line 52
    .line 53
    invoke-direct {v0, p0, v2}, Lib3;-><init>(Landroid/view/Window;Lnu0;)V

    .line 54
    .line 55
    .line 56
    goto :goto_0

    .line 57
    :cond_3
    new-instance v0, Lib3;

    .line 58
    .line 59
    invoke-direct {v0, p0, v2}, Lib3;-><init>(Landroid/view/Window;Lnu0;)V

    .line 60
    .line 61
    .line 62
    :goto_0
    invoke-virtual {v0}, Lyz3;->e()V

    .line 63
    .line 64
    .line 65
    const/4 p0, 0x1

    .line 66
    invoke-virtual {v0, p0}, Lyz3;->f(I)V

    .line 67
    .line 68
    .line 69
    return-void

    .line 70
    :cond_4
    sget v0, Landroid/os/Build$VERSION;->SDK_INT:I

    .line 71
    .line 72
    if-lt v0, v1, :cond_5

    .line 73
    .line 74
    invoke-virtual {p0}, Landroid/view/Window;->getAttributes()Landroid/view/WindowManager$LayoutParams;

    .line 75
    .line 76
    .line 77
    move-result-object v0

    .line 78
    invoke-static {v0}, Lyv2;->e(Landroid/view/WindowManager$LayoutParams;)V

    .line 79
    .line 80
    .line 81
    invoke-static {p0}, Leb3;->d(Landroid/view/Window;)V

    .line 82
    .line 83
    .line 84
    :cond_5
    const/16 v0, 0x800

    .line 85
    .line 86
    invoke-virtual {p0, v0}, Landroid/view/Window;->addFlags(I)V

    .line 87
    .line 88
    .line 89
    const/16 v0, 0x400

    .line 90
    .line 91
    invoke-virtual {p0, v0}, Landroid/view/Window;->clearFlags(I)V

    .line 92
    .line 93
    .line 94
    return-void
.end method

.method public static final updateEdgeToEdgeFeatureFlag(Landroid/app/Activity;)V
    .locals 3

    .line 1
    invoke-virtual {p0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-static {p0}, Lcom/facebook/react/util/AndroidVersion;->isAtLeastTargetSdk35$ReactAndroid(Landroid/content/Context;)Z

    .line 5
    .line 6
    .line 7
    move-result v0

    .line 8
    if-eqz v0, :cond_1

    .line 9
    .line 10
    sget v0, Landroid/os/Build$VERSION;->SDK_INT:I

    .line 11
    .line 12
    const/16 v1, 0x24

    .line 13
    .line 14
    const/4 v2, 0x1

    .line 15
    if-lt v0, v1, :cond_0

    .line 16
    .line 17
    sput-boolean v2, Lcom/facebook/react/views/view/WindowUtilKt;->isEdgeToEdgeFeatureFlagOn:Z

    .line 18
    .line 19
    goto :goto_0

    .line 20
    :cond_0
    const v0, 0x101069a

    .line 21
    .line 22
    .line 23
    filled-new-array {v0}, [I

    .line 24
    .line 25
    .line 26
    move-result-object v0

    .line 27
    invoke-virtual {p0}, Landroid/content/Context;->getTheme()Landroid/content/res/Resources$Theme;

    .line 28
    .line 29
    .line 30
    move-result-object v1

    .line 31
    invoke-virtual {v1, v0}, Landroid/content/res/Resources$Theme;->obtainStyledAttributes([I)Landroid/content/res/TypedArray;

    .line 32
    .line 33
    .line 34
    move-result-object v0

    .line 35
    invoke-virtual {v0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 36
    .line 37
    .line 38
    const/4 v1, 0x0

    .line 39
    :try_start_0
    invoke-virtual {v0, v1, v1}, Landroid/content/res/TypedArray;->getBoolean(IZ)Z

    .line 40
    .line 41
    .line 42
    move-result v1
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    .line 43
    xor-int/2addr v1, v2

    .line 44
    invoke-virtual {v0}, Landroid/content/res/TypedArray;->recycle()V

    .line 45
    .line 46
    .line 47
    sput-boolean v1, Lcom/facebook/react/views/view/WindowUtilKt;->isEdgeToEdgeFeatureFlagOn:Z

    .line 48
    .line 49
    goto :goto_0

    .line 50
    :catchall_0
    move-exception p0

    .line 51
    invoke-virtual {v0}, Landroid/content/res/TypedArray;->recycle()V

    .line 52
    .line 53
    .line 54
    throw p0

    .line 55
    :cond_1
    :goto_0
    sget-boolean v0, Lcom/facebook/react/views/view/WindowUtilKt;->isEdgeToEdgeFeatureFlagOn:Z

    .line 56
    .line 57
    if-eqz v0, :cond_2

    .line 58
    .line 59
    invoke-virtual {p0}, Landroid/app/Activity;->getWindow()Landroid/view/Window;

    .line 60
    .line 61
    .line 62
    move-result-object p0

    .line 63
    invoke-virtual {p0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 64
    .line 65
    .line 66
    invoke-static {p0}, Lcom/facebook/react/views/view/WindowUtilKt;->enableEdgeToEdge(Landroid/view/Window;)V

    .line 67
    .line 68
    .line 69
    :cond_2
    return-void
.end method
