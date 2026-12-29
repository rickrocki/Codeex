.class public abstract Lmm1;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Lyl2;


# static fields
.field public static final v0:Ljava/lang/reflect/Method;

.field public static final w0:Ljava/lang/reflect/Method;


# instance fields
.field public final W:Landroid/content/Context;

.field public X:Landroid/widget/ListAdapter;

.field public Y:Lki0;

.field public final Z:I

.field public a0:I

.field public b0:I

.field public c0:I

.field public final d0:S

.field public e0:Z

.field public f0:Z

.field public g0:Z

.field public h0:I

.field public final i0:I

.field public j0:Ljm1;

.field public k0:Landroid/view/View;

.field public l0:Landroid/widget/AdapterView$OnItemClickListener;

.field public final m0:Lim1;

.field public final n0:Llm1;

.field public final o0:Lkm1;

.field public final p0:Lim1;

.field public final q0:Landroid/os/Handler;

.field public final r0:Landroid/graphics/Rect;

.field public s0:Landroid/graphics/Rect;

.field public t0:Z

.field public final u0:Lv8;


# direct methods
.method static constructor <clinit>()V
    .locals 4

    .line 1
    const-string v0, "ListPopupWindow"

    .line 2
    .line 3
    const-class v1, Landroid/widget/PopupWindow;

    .line 4
    .line 5
    sget v2, Landroid/os/Build$VERSION;->SDK_INT:I

    .line 6
    .line 7
    const/16 v3, 0x1c

    .line 8
    .line 9
    if-gt v2, v3, :cond_0

    .line 10
    .line 11
    :try_start_0
    const-string v2, "setClipToScreenEnabled"

    .line 12
    .line 13
    sget-object v3, Ljava/lang/Boolean;->TYPE:Ljava/lang/Class;

    .line 14
    .line 15
    filled-new-array {v3}, [Ljava/lang/Class;

    .line 16
    .line 17
    .line 18
    move-result-object v3

    .line 19
    invoke-virtual {v1, v2, v3}, Ljava/lang/Class;->getDeclaredMethod(Ljava/lang/String;[Ljava/lang/Class;)Ljava/lang/reflect/Method;

    .line 20
    .line 21
    .line 22
    move-result-object v2

    .line 23
    sput-object v2, Lmm1;->v0:Ljava/lang/reflect/Method;
    :try_end_0
    .catch Ljava/lang/NoSuchMethodException; {:try_start_0 .. :try_end_0} :catch_0

    .line 24
    .line 25
    goto :goto_0

    .line 26
    :catch_0
    const-string v2, "Could not find method setClipToScreenEnabled() on PopupWindow. Oh well."

    .line 27
    .line 28
    invoke-static {v0, v2}, Landroid/util/Log;->i(Ljava/lang/String;Ljava/lang/String;)I

    .line 29
    .line 30
    .line 31
    :goto_0
    :try_start_1
    const-string v2, "setEpicenterBounds"

    .line 32
    .line 33
    const-class v3, Landroid/graphics/Rect;

    .line 34
    .line 35
    filled-new-array {v3}, [Ljava/lang/Class;

    .line 36
    .line 37
    .line 38
    move-result-object v3

    .line 39
    invoke-virtual {v1, v2, v3}, Ljava/lang/Class;->getDeclaredMethod(Ljava/lang/String;[Ljava/lang/Class;)Ljava/lang/reflect/Method;

    .line 40
    .line 41
    .line 42
    move-result-object v1

    .line 43
    sput-object v1, Lmm1;->w0:Ljava/lang/reflect/Method;
    :try_end_1
    .catch Ljava/lang/NoSuchMethodException; {:try_start_1 .. :try_end_1} :catch_1

    .line 44
    .line 45
    goto :goto_1

    .line 46
    :catch_1
    const-string v1, "Could not find method setEpicenterBounds(Rect) on PopupWindow. Oh well."

    .line 47
    .line 48
    invoke-static {v0, v1}, Landroid/util/Log;->i(Ljava/lang/String;Ljava/lang/String;)I

    .line 49
    .line 50
    .line 51
    :cond_0
    :goto_1
    return-void
.end method

.method public constructor <init>(Landroid/content/Context;Landroid/util/AttributeSet;I)V
    .locals 4

    .line 1
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 2
    .line 3
    .line 4
    const/4 v0, -0x2

    .line 5
    iput v0, p0, Lmm1;->Z:I

    .line 6
    .line 7
    iput v0, p0, Lmm1;->a0:I

    .line 8
    .line 9
    const/16 v0, 0x3ea

    .line 10
    .line 11
    iput-short v0, p0, Lmm1;->d0:S

    .line 12
    .line 13
    const/4 v0, 0x0

    .line 14
    iput v0, p0, Lmm1;->h0:I

    .line 15
    .line 16
    const v1, 0x7fffffff

    .line 17
    .line 18
    .line 19
    iput v1, p0, Lmm1;->i0:I

    .line 20
    .line 21
    new-instance v1, Lim1;

    .line 22
    .line 23
    const/4 v2, 0x1

    .line 24
    invoke-direct {v1, p0, v2}, Lim1;-><init>(Lmm1;B)V

    .line 25
    .line 26
    .line 27
    iput-object v1, p0, Lmm1;->m0:Lim1;

    .line 28
    .line 29
    new-instance v1, Llm1;

    .line 30
    .line 31
    invoke-direct {v1, p0}, Llm1;-><init>(Lmm1;)V

    .line 32
    .line 33
    .line 34
    iput-object v1, p0, Lmm1;->n0:Llm1;

    .line 35
    .line 36
    new-instance v1, Lkm1;

    .line 37
    .line 38
    invoke-direct {v1, p0}, Lkm1;-><init>(Lmm1;)V

    .line 39
    .line 40
    .line 41
    iput-object v1, p0, Lmm1;->o0:Lkm1;

    .line 42
    .line 43
    new-instance v1, Lim1;

    .line 44
    .line 45
    invoke-direct {v1, p0, v0}, Lim1;-><init>(Lmm1;B)V

    .line 46
    .line 47
    .line 48
    iput-object v1, p0, Lmm1;->p0:Lim1;

    .line 49
    .line 50
    new-instance v1, Landroid/graphics/Rect;

    .line 51
    .line 52
    invoke-direct {v1}, Landroid/graphics/Rect;-><init>()V

    .line 53
    .line 54
    .line 55
    iput-object v1, p0, Lmm1;->r0:Landroid/graphics/Rect;

    .line 56
    .line 57
    iput-object p1, p0, Lmm1;->W:Landroid/content/Context;

    .line 58
    .line 59
    new-instance v1, Landroid/os/Handler;

    .line 60
    .line 61
    invoke-virtual {p1}, Landroid/content/Context;->getMainLooper()Landroid/os/Looper;

    .line 62
    .line 63
    .line 64
    move-result-object v3

    .line 65
    invoke-direct {v1, v3}, Landroid/os/Handler;-><init>(Landroid/os/Looper;)V

    .line 66
    .line 67
    .line 68
    iput-object v1, p0, Lmm1;->q0:Landroid/os/Handler;

    .line 69
    .line 70
    sget-object v1, Lm82;->o:[I

    .line 71
    .line 72
    invoke-virtual {p1, p2, v1, p3, v0}, Landroid/content/Context;->obtainStyledAttributes(Landroid/util/AttributeSet;[III)Landroid/content/res/TypedArray;

    .line 73
    .line 74
    .line 75
    move-result-object v1

    .line 76
    invoke-virtual {v1, v0, v0}, Landroid/content/res/TypedArray;->getDimensionPixelOffset(II)I

    .line 77
    .line 78
    .line 79
    move-result v3

    .line 80
    iput v3, p0, Lmm1;->b0:I

    .line 81
    .line 82
    invoke-virtual {v1, v2, v0}, Landroid/content/res/TypedArray;->getDimensionPixelOffset(II)I

    .line 83
    .line 84
    .line 85
    move-result v3

    .line 86
    iput v3, p0, Lmm1;->c0:I

    .line 87
    .line 88
    if-eqz v3, :cond_0

    .line 89
    .line 90
    iput-boolean v2, p0, Lmm1;->e0:Z

    .line 91
    .line 92
    :cond_0
    invoke-virtual {v1}, Landroid/content/res/TypedArray;->recycle()V

    .line 93
    .line 94
    .line 95
    new-instance v1, Lv8;

    .line 96
    .line 97
    invoke-direct {v1, p1, p2, p3, v0}, Landroid/widget/PopupWindow;-><init>(Landroid/content/Context;Landroid/util/AttributeSet;II)V

    .line 98
    .line 99
    .line 100
    sget-object v3, Lm82;->s:[I

    .line 101
    .line 102
    invoke-virtual {p1, p2, v3, p3, v0}, Landroid/content/Context;->obtainStyledAttributes(Landroid/util/AttributeSet;[III)Landroid/content/res/TypedArray;

    .line 103
    .line 104
    .line 105
    move-result-object p2

    .line 106
    const/4 p3, 0x2

    .line 107
    invoke-virtual {p2, p3}, Landroid/content/res/TypedArray;->hasValue(I)Z

    .line 108
    .line 109
    .line 110
    move-result v3

    .line 111
    if-eqz v3, :cond_1

    .line 112
    .line 113
    invoke-virtual {p2, p3, v0}, Landroid/content/res/TypedArray;->getBoolean(IZ)Z

    .line 114
    .line 115
    .line 116
    move-result p3

    .line 117
    invoke-virtual {v1, p3}, Landroid/widget/PopupWindow;->setOverlapAnchor(Z)V

    .line 118
    .line 119
    .line 120
    :cond_1
    invoke-virtual {p2, v0}, Landroid/content/res/TypedArray;->hasValue(I)Z

    .line 121
    .line 122
    .line 123
    move-result p3

    .line 124
    if-eqz p3, :cond_2

    .line 125
    .line 126
    invoke-virtual {p2, v0, v0}, Landroid/content/res/TypedArray;->getResourceId(II)I

    .line 127
    .line 128
    .line 129
    move-result p3

    .line 130
    if-eqz p3, :cond_2

    .line 131
    .line 132
    invoke-static {p1, p3}, Lxu3;->c(Landroid/content/Context;I)Landroid/graphics/drawable/Drawable;

    .line 133
    .line 134
    .line 135
    move-result-object p1

    .line 136
    goto :goto_0

    .line 137
    :cond_2
    invoke-virtual {p2, v0}, Landroid/content/res/TypedArray;->getDrawable(I)Landroid/graphics/drawable/Drawable;

    .line 138
    .line 139
    .line 140
    move-result-object p1

    .line 141
    :goto_0
    invoke-virtual {v1, p1}, Landroid/widget/PopupWindow;->setBackgroundDrawable(Landroid/graphics/drawable/Drawable;)V

    .line 142
    .line 143
    .line 144
    invoke-virtual {p2}, Landroid/content/res/TypedArray;->recycle()V

    .line 145
    .line 146
    .line 147
    iput-object v1, p0, Lmm1;->u0:Lv8;

    .line 148
    .line 149
    invoke-virtual {v1, v2}, Landroid/widget/PopupWindow;->setInputMethodMode(I)V

    .line 150
    .line 151
    .line 152
    return-void
.end method


# virtual methods
.method public final a()I
    .locals 0

    .line 1
    iget p0, p0, Lmm1;->b0:I

    .line 2
    .line 3
    return p0
.end method

.method public final c(I)V
    .locals 0

    .line 1
    iput p1, p0, Lmm1;->b0:I

    .line 2
    .line 3
    return-void
.end method

.method public final dismiss()V
    .locals 2

    .line 1
    iget-object v0, p0, Lmm1;->u0:Lv8;

    .line 2
    .line 3
    invoke-virtual {v0}, Landroid/widget/PopupWindow;->dismiss()V

    .line 4
    .line 5
    .line 6
    const/4 v1, 0x0

    .line 7
    invoke-virtual {v0, v1}, Landroid/widget/PopupWindow;->setContentView(Landroid/view/View;)V

    .line 8
    .line 9
    .line 10
    iput-object v1, p0, Lmm1;->Y:Lki0;

    .line 11
    .line 12
    iget-object v0, p0, Lmm1;->q0:Landroid/os/Handler;

    .line 13
    .line 14
    iget-object p0, p0, Lmm1;->m0:Lim1;

    .line 15
    .line 16
    invoke-virtual {v0, p0}, Landroid/os/Handler;->removeCallbacks(Ljava/lang/Runnable;)V

    .line 17
    .line 18
    .line 19
    return-void
.end method

.method public final e()Landroid/graphics/drawable/Drawable;
    .locals 0

    .line 1
    iget-object p0, p0, Lmm1;->u0:Lv8;

    .line 2
    .line 3
    invoke-virtual {p0}, Landroid/widget/PopupWindow;->getBackground()Landroid/graphics/drawable/Drawable;

    .line 4
    .line 5
    .line 6
    move-result-object p0

    .line 7
    return-object p0
.end method

.method public final g(Landroid/graphics/drawable/Drawable;)V
    .locals 0

    .line 1
    iget-object p0, p0, Lmm1;->u0:Lv8;

    .line 2
    .line 3
    invoke-virtual {p0, p1}, Landroid/widget/PopupWindow;->setBackgroundDrawable(Landroid/graphics/drawable/Drawable;)V

    .line 4
    .line 5
    .line 6
    return-void
.end method

.method public final h()Lki0;
    .locals 0

    .line 1
    iget-object p0, p0, Lmm1;->Y:Lki0;

    .line 2
    .line 3
    return-object p0
.end method

.method public final isShowing()Z
    .locals 0

    .line 1
    iget-object p0, p0, Lmm1;->u0:Lv8;

    .line 2
    .line 3
    invoke-virtual {p0}, Landroid/widget/PopupWindow;->isShowing()Z

    .line 4
    .line 5
    .line 6
    move-result p0

    .line 7
    return p0
.end method

.method public final j(I)V
    .locals 0

    .line 1
    iput p1, p0, Lmm1;->c0:I

    .line 2
    .line 3
    const/4 p1, 0x1

    .line 4
    iput-boolean p1, p0, Lmm1;->e0:Z

    .line 5
    .line 6
    return-void
.end method

.method public final m()I
    .locals 1

    .line 1
    iget-boolean v0, p0, Lmm1;->e0:Z

    .line 2
    .line 3
    if-nez v0, :cond_0

    .line 4
    .line 5
    const/4 p0, 0x0

    .line 6
    return p0

    .line 7
    :cond_0
    iget p0, p0, Lmm1;->c0:I

    .line 8
    .line 9
    return p0
.end method

.method public n(Landroid/widget/ListAdapter;)V
    .locals 2

    .line 1
    iget-object v0, p0, Lmm1;->j0:Ljm1;

    .line 2
    .line 3
    if-nez v0, :cond_0

    .line 4
    .line 5
    new-instance v0, Ljm1;

    .line 6
    .line 7
    invoke-direct {v0, p0}, Ljm1;-><init>(Lmm1;)V

    .line 8
    .line 9
    .line 10
    iput-object v0, p0, Lmm1;->j0:Ljm1;

    .line 11
    .line 12
    goto :goto_0

    .line 13
    :cond_0
    iget-object v1, p0, Lmm1;->X:Landroid/widget/ListAdapter;

    .line 14
    .line 15
    if-eqz v1, :cond_1

    .line 16
    .line 17
    invoke-interface {v1, v0}, Landroid/widget/Adapter;->unregisterDataSetObserver(Landroid/database/DataSetObserver;)V

    .line 18
    .line 19
    .line 20
    :cond_1
    :goto_0
    iput-object p1, p0, Lmm1;->X:Landroid/widget/ListAdapter;

    .line 21
    .line 22
    if-eqz p1, :cond_2

    .line 23
    .line 24
    iget-object v0, p0, Lmm1;->j0:Ljm1;

    .line 25
    .line 26
    invoke-interface {p1, v0}, Landroid/widget/Adapter;->registerDataSetObserver(Landroid/database/DataSetObserver;)V

    .line 27
    .line 28
    .line 29
    :cond_2
    iget-object p1, p0, Lmm1;->Y:Lki0;

    .line 30
    .line 31
    if-eqz p1, :cond_3

    .line 32
    .line 33
    iget-object p0, p0, Lmm1;->X:Landroid/widget/ListAdapter;

    .line 34
    .line 35
    invoke-virtual {p1, p0}, Landroid/widget/AbsListView;->setAdapter(Landroid/widget/ListAdapter;)V

    .line 36
    .line 37
    .line 38
    :cond_3
    return-void
.end method

.method public o(Landroid/content/Context;Z)Lki0;
    .locals 0

    .line 1
    new-instance p0, Lki0;

    .line 2
    .line 3
    invoke-direct {p0, p1, p2}, Lki0;-><init>(Landroid/content/Context;Z)V

    .line 4
    .line 5
    .line 6
    return-object p0
.end method

.method public final p(I)V
    .locals 2

    .line 1
    iget-object v0, p0, Lmm1;->u0:Lv8;

    .line 2
    .line 3
    invoke-virtual {v0}, Landroid/widget/PopupWindow;->getBackground()Landroid/graphics/drawable/Drawable;

    .line 4
    .line 5
    .line 6
    move-result-object v0

    .line 7
    if-eqz v0, :cond_0

    .line 8
    .line 9
    iget-object v1, p0, Lmm1;->r0:Landroid/graphics/Rect;

    .line 10
    .line 11
    invoke-virtual {v0, v1}, Landroid/graphics/drawable/Drawable;->getPadding(Landroid/graphics/Rect;)Z

    .line 12
    .line 13
    .line 14
    iget v0, v1, Landroid/graphics/Rect;->left:I

    .line 15
    .line 16
    iget v1, v1, Landroid/graphics/Rect;->right:I

    .line 17
    .line 18
    add-int/2addr v0, v1

    .line 19
    add-int/2addr v0, p1

    .line 20
    iput v0, p0, Lmm1;->a0:I

    .line 21
    .line 22
    return-void

    .line 23
    :cond_0
    iput p1, p0, Lmm1;->a0:I

    .line 24
    .line 25
    return-void
.end method

.method public final show()V
    .locals 13

    .line 1
    iget-object v0, p0, Lmm1;->Y:Lki0;

    .line 2
    .line 3
    iget-object v1, p0, Lmm1;->W:Landroid/content/Context;

    .line 4
    .line 5
    const/4 v2, 0x1

    .line 6
    iget-object v3, p0, Lmm1;->u0:Lv8;

    .line 7
    .line 8
    if-nez v0, :cond_0

    .line 9
    .line 10
    iget-boolean v0, p0, Lmm1;->t0:Z

    .line 11
    .line 12
    xor-int/2addr v0, v2

    .line 13
    invoke-virtual {p0, v1, v0}, Lmm1;->o(Landroid/content/Context;Z)Lki0;

    .line 14
    .line 15
    .line 16
    move-result-object v0

    .line 17
    iput-object v0, p0, Lmm1;->Y:Lki0;

    .line 18
    .line 19
    iget-object v4, p0, Lmm1;->X:Landroid/widget/ListAdapter;

    .line 20
    .line 21
    invoke-virtual {v0, v4}, Landroid/widget/AbsListView;->setAdapter(Landroid/widget/ListAdapter;)V

    .line 22
    .line 23
    .line 24
    iget-object v0, p0, Lmm1;->Y:Lki0;

    .line 25
    .line 26
    iget-object v4, p0, Lmm1;->l0:Landroid/widget/AdapterView$OnItemClickListener;

    .line 27
    .line 28
    invoke-virtual {v0, v4}, Landroid/widget/AdapterView;->setOnItemClickListener(Landroid/widget/AdapterView$OnItemClickListener;)V

    .line 29
    .line 30
    .line 31
    iget-object v0, p0, Lmm1;->Y:Lki0;

    .line 32
    .line 33
    invoke-virtual {v0, v2}, Landroid/view/View;->setFocusable(Z)V

    .line 34
    .line 35
    .line 36
    iget-object v0, p0, Lmm1;->Y:Lki0;

    .line 37
    .line 38
    invoke-virtual {v0, v2}, Landroid/view/View;->setFocusableInTouchMode(Z)V

    .line 39
    .line 40
    .line 41
    iget-object v0, p0, Lmm1;->Y:Lki0;

    .line 42
    .line 43
    new-instance v4, Lfm1;

    .line 44
    .line 45
    invoke-direct {v4, p0}, Lfm1;-><init>(Lmm1;)V

    .line 46
    .line 47
    .line 48
    invoke-virtual {v0, v4}, Landroid/widget/AdapterView;->setOnItemSelectedListener(Landroid/widget/AdapterView$OnItemSelectedListener;)V

    .line 49
    .line 50
    .line 51
    iget-object v0, p0, Lmm1;->Y:Lki0;

    .line 52
    .line 53
    iget-object v4, p0, Lmm1;->o0:Lkm1;

    .line 54
    .line 55
    invoke-virtual {v0, v4}, Landroid/widget/AbsListView;->setOnScrollListener(Landroid/widget/AbsListView$OnScrollListener;)V

    .line 56
    .line 57
    .line 58
    iget-object v0, p0, Lmm1;->Y:Lki0;

    .line 59
    .line 60
    invoke-virtual {v3, v0}, Landroid/widget/PopupWindow;->setContentView(Landroid/view/View;)V

    .line 61
    .line 62
    .line 63
    goto :goto_0

    .line 64
    :cond_0
    invoke-virtual {v3}, Landroid/widget/PopupWindow;->getContentView()Landroid/view/View;

    .line 65
    .line 66
    .line 67
    move-result-object v0

    .line 68
    check-cast v0, Landroid/view/ViewGroup;

    .line 69
    .line 70
    :goto_0
    invoke-virtual {v3}, Landroid/widget/PopupWindow;->getBackground()Landroid/graphics/drawable/Drawable;

    .line 71
    .line 72
    .line 73
    move-result-object v0

    .line 74
    iget-object v4, p0, Lmm1;->r0:Landroid/graphics/Rect;

    .line 75
    .line 76
    const/4 v5, 0x0

    .line 77
    if-eqz v0, :cond_1

    .line 78
    .line 79
    invoke-virtual {v0, v4}, Landroid/graphics/drawable/Drawable;->getPadding(Landroid/graphics/Rect;)Z

    .line 80
    .line 81
    .line 82
    iget v0, v4, Landroid/graphics/Rect;->top:I

    .line 83
    .line 84
    iget v6, v4, Landroid/graphics/Rect;->bottom:I

    .line 85
    .line 86
    add-int/2addr v6, v0

    .line 87
    iget-boolean v7, p0, Lmm1;->e0:Z

    .line 88
    .line 89
    if-nez v7, :cond_2

    .line 90
    .line 91
    neg-int v0, v0

    .line 92
    iput v0, p0, Lmm1;->c0:I

    .line 93
    .line 94
    goto :goto_1

    .line 95
    :cond_1
    invoke-virtual {v4}, Landroid/graphics/Rect;->setEmpty()V

    .line 96
    .line 97
    .line 98
    move v6, v5

    .line 99
    :cond_2
    :goto_1
    invoke-virtual {v3}, Landroid/widget/PopupWindow;->getInputMethodMode()I

    .line 100
    .line 101
    .line 102
    move-result v0

    .line 103
    const/4 v7, 0x2

    .line 104
    if-ne v0, v7, :cond_3

    .line 105
    .line 106
    move v0, v2

    .line 107
    goto :goto_2

    .line 108
    :cond_3
    move v0, v5

    .line 109
    :goto_2
    iget-object v8, p0, Lmm1;->k0:Landroid/view/View;

    .line 110
    .line 111
    iget v9, p0, Lmm1;->c0:I

    .line 112
    .line 113
    invoke-static {v3, v8, v9, v0}, Lgm1;->a(Landroid/widget/PopupWindow;Landroid/view/View;IZ)I

    .line 114
    .line 115
    .line 116
    move-result v0

    .line 117
    iget v8, p0, Lmm1;->Z:I

    .line 118
    .line 119
    const/4 v9, -0x2

    .line 120
    const/4 v10, -0x1

    .line 121
    if-ne v8, v10, :cond_4

    .line 122
    .line 123
    add-int/2addr v0, v6

    .line 124
    goto :goto_5

    .line 125
    :cond_4
    iget v11, p0, Lmm1;->a0:I

    .line 126
    .line 127
    if-eq v11, v9, :cond_6

    .line 128
    .line 129
    const/high16 v12, 0x40000000    # 2.0f

    .line 130
    .line 131
    if-eq v11, v10, :cond_5

    .line 132
    .line 133
    invoke-static {v11, v12}, Landroid/view/View$MeasureSpec;->makeMeasureSpec(II)I

    .line 134
    .line 135
    .line 136
    move-result v1

    .line 137
    goto :goto_3

    .line 138
    :cond_5
    invoke-virtual {v1}, Landroid/content/Context;->getResources()Landroid/content/res/Resources;

    .line 139
    .line 140
    .line 141
    move-result-object v1

    .line 142
    invoke-virtual {v1}, Landroid/content/res/Resources;->getDisplayMetrics()Landroid/util/DisplayMetrics;

    .line 143
    .line 144
    .line 145
    move-result-object v1

    .line 146
    iget v1, v1, Landroid/util/DisplayMetrics;->widthPixels:I

    .line 147
    .line 148
    iget v11, v4, Landroid/graphics/Rect;->left:I

    .line 149
    .line 150
    iget v4, v4, Landroid/graphics/Rect;->right:I

    .line 151
    .line 152
    add-int/2addr v11, v4

    .line 153
    sub-int/2addr v1, v11

    .line 154
    invoke-static {v1, v12}, Landroid/view/View$MeasureSpec;->makeMeasureSpec(II)I

    .line 155
    .line 156
    .line 157
    move-result v1

    .line 158
    goto :goto_3

    .line 159
    :cond_6
    invoke-virtual {v1}, Landroid/content/Context;->getResources()Landroid/content/res/Resources;

    .line 160
    .line 161
    .line 162
    move-result-object v1

    .line 163
    invoke-virtual {v1}, Landroid/content/res/Resources;->getDisplayMetrics()Landroid/util/DisplayMetrics;

    .line 164
    .line 165
    .line 166
    move-result-object v1

    .line 167
    iget v1, v1, Landroid/util/DisplayMetrics;->widthPixels:I

    .line 168
    .line 169
    iget v11, v4, Landroid/graphics/Rect;->left:I

    .line 170
    .line 171
    iget v4, v4, Landroid/graphics/Rect;->right:I

    .line 172
    .line 173
    add-int/2addr v11, v4

    .line 174
    sub-int/2addr v1, v11

    .line 175
    const/high16 v4, -0x80000000

    .line 176
    .line 177
    invoke-static {v1, v4}, Landroid/view/View$MeasureSpec;->makeMeasureSpec(II)I

    .line 178
    .line 179
    .line 180
    move-result v1

    .line 181
    :goto_3
    iget-object v4, p0, Lmm1;->Y:Lki0;

    .line 182
    .line 183
    invoke-virtual {v4, v1, v0}, Lki0;->a(II)I

    .line 184
    .line 185
    .line 186
    move-result v0

    .line 187
    if-lez v0, :cond_7

    .line 188
    .line 189
    iget-object v1, p0, Lmm1;->Y:Lki0;

    .line 190
    .line 191
    invoke-virtual {v1}, Landroid/view/View;->getPaddingTop()I

    .line 192
    .line 193
    .line 194
    move-result v1

    .line 195
    iget-object v4, p0, Lmm1;->Y:Lki0;

    .line 196
    .line 197
    invoke-virtual {v4}, Landroid/view/View;->getPaddingBottom()I

    .line 198
    .line 199
    .line 200
    move-result v4

    .line 201
    add-int/2addr v4, v1

    .line 202
    add-int/2addr v4, v6

    .line 203
    goto :goto_4

    .line 204
    :cond_7
    move v4, v5

    .line 205
    :goto_4
    add-int/2addr v0, v4

    .line 206
    :goto_5
    invoke-virtual {v3}, Landroid/widget/PopupWindow;->getInputMethodMode()I

    .line 207
    .line 208
    .line 209
    move-result v1

    .line 210
    if-ne v1, v7, :cond_8

    .line 211
    .line 212
    move v1, v2

    .line 213
    goto :goto_6

    .line 214
    :cond_8
    move v1, v5

    .line 215
    :goto_6
    iget-short v4, p0, Lmm1;->d0:S

    .line 216
    .line 217
    invoke-virtual {v3, v4}, Landroid/widget/PopupWindow;->setWindowLayoutType(I)V

    .line 218
    .line 219
    .line 220
    invoke-virtual {v3}, Landroid/widget/PopupWindow;->isShowing()Z

    .line 221
    .line 222
    .line 223
    move-result v4

    .line 224
    if-eqz v4, :cond_13

    .line 225
    .line 226
    iget-object v4, p0, Lmm1;->k0:Landroid/view/View;

    .line 227
    .line 228
    invoke-virtual {v4}, Landroid/view/View;->isAttachedToWindow()Z

    .line 229
    .line 230
    .line 231
    move-result v4

    .line 232
    if-eqz v4, :cond_1f

    .line 233
    .line 234
    iget v4, p0, Lmm1;->a0:I

    .line 235
    .line 236
    if-ne v4, v10, :cond_9

    .line 237
    .line 238
    move v4, v10

    .line 239
    goto :goto_7

    .line 240
    :cond_9
    if-ne v4, v9, :cond_a

    .line 241
    .line 242
    iget-object v4, p0, Lmm1;->k0:Landroid/view/View;

    .line 243
    .line 244
    invoke-virtual {v4}, Landroid/view/View;->getWidth()I

    .line 245
    .line 246
    .line 247
    move-result v4

    .line 248
    :cond_a
    :goto_7
    if-ne v8, v10, :cond_f

    .line 249
    .line 250
    if-eqz v1, :cond_b

    .line 251
    .line 252
    move v8, v0

    .line 253
    goto :goto_8

    .line 254
    :cond_b
    move v8, v10

    .line 255
    :goto_8
    iget v0, p0, Lmm1;->a0:I

    .line 256
    .line 257
    if-eqz v1, :cond_d

    .line 258
    .line 259
    if-ne v0, v10, :cond_c

    .line 260
    .line 261
    move v0, v10

    .line 262
    goto :goto_9

    .line 263
    :cond_c
    move v0, v5

    .line 264
    :goto_9
    invoke-virtual {v3, v0}, Landroid/widget/PopupWindow;->setWidth(I)V

    .line 265
    .line 266
    .line 267
    invoke-virtual {v3, v5}, Landroid/widget/PopupWindow;->setHeight(I)V

    .line 268
    .line 269
    .line 270
    goto :goto_a

    .line 271
    :cond_d
    if-ne v0, v10, :cond_e

    .line 272
    .line 273
    move v5, v10

    .line 274
    :cond_e
    invoke-virtual {v3, v5}, Landroid/widget/PopupWindow;->setWidth(I)V

    .line 275
    .line 276
    .line 277
    invoke-virtual {v3, v10}, Landroid/widget/PopupWindow;->setHeight(I)V

    .line 278
    .line 279
    .line 280
    goto :goto_a

    .line 281
    :cond_f
    if-ne v8, v9, :cond_10

    .line 282
    .line 283
    move v8, v0

    .line 284
    :cond_10
    :goto_a
    invoke-virtual {v3, v2}, Landroid/widget/PopupWindow;->setOutsideTouchable(Z)V

    .line 285
    .line 286
    .line 287
    move v0, v4

    .line 288
    iget-object v4, p0, Lmm1;->k0:Landroid/view/View;

    .line 289
    .line 290
    iget v5, p0, Lmm1;->b0:I

    .line 291
    .line 292
    iget v6, p0, Lmm1;->c0:I

    .line 293
    .line 294
    if-gez v0, :cond_11

    .line 295
    .line 296
    move v7, v10

    .line 297
    goto :goto_b

    .line 298
    :cond_11
    move v7, v0

    .line 299
    :goto_b
    if-gez v8, :cond_12

    .line 300
    .line 301
    move v8, v10

    .line 302
    :cond_12
    invoke-virtual/range {v3 .. v8}, Landroid/widget/PopupWindow;->update(Landroid/view/View;IIII)V

    .line 303
    .line 304
    .line 305
    return-void

    .line 306
    :cond_13
    iget v1, p0, Lmm1;->a0:I

    .line 307
    .line 308
    if-ne v1, v10, :cond_14

    .line 309
    .line 310
    move v1, v10

    .line 311
    goto :goto_c

    .line 312
    :cond_14
    if-ne v1, v9, :cond_15

    .line 313
    .line 314
    iget-object v1, p0, Lmm1;->k0:Landroid/view/View;

    .line 315
    .line 316
    invoke-virtual {v1}, Landroid/view/View;->getWidth()I

    .line 317
    .line 318
    .line 319
    move-result v1

    .line 320
    :cond_15
    :goto_c
    if-ne v8, v10, :cond_16

    .line 321
    .line 322
    move v8, v10

    .line 323
    goto :goto_d

    .line 324
    :cond_16
    if-ne v8, v9, :cond_17

    .line 325
    .line 326
    move v8, v0

    .line 327
    :cond_17
    :goto_d
    invoke-virtual {v3, v1}, Landroid/widget/PopupWindow;->setWidth(I)V

    .line 328
    .line 329
    .line 330
    invoke-virtual {v3, v8}, Landroid/widget/PopupWindow;->setHeight(I)V

    .line 331
    .line 332
    .line 333
    sget v0, Landroid/os/Build$VERSION;->SDK_INT:I

    .line 334
    .line 335
    const-string v1, "ListPopupWindow"

    .line 336
    .line 337
    const/16 v4, 0x1c

    .line 338
    .line 339
    if-gt v0, v4, :cond_18

    .line 340
    .line 341
    sget-object v0, Lmm1;->v0:Ljava/lang/reflect/Method;

    .line 342
    .line 343
    if-eqz v0, :cond_19

    .line 344
    .line 345
    :try_start_0
    sget-object v5, Ljava/lang/Boolean;->TRUE:Ljava/lang/Boolean;

    .line 346
    .line 347
    filled-new-array {v5}, [Ljava/lang/Object;

    .line 348
    .line 349
    .line 350
    move-result-object v5

    .line 351
    invoke-virtual {v0, v3, v5}, Ljava/lang/reflect/Method;->invoke(Ljava/lang/Object;[Ljava/lang/Object;)Ljava/lang/Object;
    :try_end_0
    .catch Ljava/lang/Exception; {:try_start_0 .. :try_end_0} :catch_0

    .line 352
    .line 353
    .line 354
    goto :goto_e

    .line 355
    :catch_0
    const-string v0, "Could not call setClipToScreenEnabled() on PopupWindow. Oh well."

    .line 356
    .line 357
    invoke-static {v1, v0}, Landroid/util/Log;->i(Ljava/lang/String;Ljava/lang/String;)I

    .line 358
    .line 359
    .line 360
    goto :goto_e

    .line 361
    :cond_18
    invoke-static {v3, v2}, Lhm1;->b(Landroid/widget/PopupWindow;Z)V

    .line 362
    .line 363
    .line 364
    :cond_19
    :goto_e
    invoke-virtual {v3, v2}, Landroid/widget/PopupWindow;->setOutsideTouchable(Z)V

    .line 365
    .line 366
    .line 367
    iget-object v0, p0, Lmm1;->n0:Llm1;

    .line 368
    .line 369
    invoke-virtual {v3, v0}, Landroid/widget/PopupWindow;->setTouchInterceptor(Landroid/view/View$OnTouchListener;)V

    .line 370
    .line 371
    .line 372
    iget-boolean v0, p0, Lmm1;->g0:Z

    .line 373
    .line 374
    if-eqz v0, :cond_1a

    .line 375
    .line 376
    iget-boolean v0, p0, Lmm1;->f0:Z

    .line 377
    .line 378
    invoke-virtual {v3, v0}, Landroid/widget/PopupWindow;->setOverlapAnchor(Z)V

    .line 379
    .line 380
    .line 381
    :cond_1a
    sget v0, Landroid/os/Build$VERSION;->SDK_INT:I

    .line 382
    .line 383
    if-gt v0, v4, :cond_1b

    .line 384
    .line 385
    sget-object v0, Lmm1;->w0:Ljava/lang/reflect/Method;

    .line 386
    .line 387
    if-eqz v0, :cond_1c

    .line 388
    .line 389
    :try_start_1
    iget-object v4, p0, Lmm1;->s0:Landroid/graphics/Rect;

    .line 390
    .line 391
    filled-new-array {v4}, [Ljava/lang/Object;

    .line 392
    .line 393
    .line 394
    move-result-object v4

    .line 395
    invoke-virtual {v0, v3, v4}, Ljava/lang/reflect/Method;->invoke(Ljava/lang/Object;[Ljava/lang/Object;)Ljava/lang/Object;
    :try_end_1
    .catch Ljava/lang/Exception; {:try_start_1 .. :try_end_1} :catch_1

    .line 396
    .line 397
    .line 398
    goto :goto_f

    .line 399
    :catch_1
    move-exception v0

    .line 400
    const-string v4, "Could not invoke setEpicenterBounds on PopupWindow"

    .line 401
    .line 402
    invoke-static {v1, v4, v0}, Landroid/util/Log;->e(Ljava/lang/String;Ljava/lang/String;Ljava/lang/Throwable;)I

    .line 403
    .line 404
    .line 405
    goto :goto_f

    .line 406
    :cond_1b
    iget-object v0, p0, Lmm1;->s0:Landroid/graphics/Rect;

    .line 407
    .line 408
    invoke-static {v3, v0}, Lhm1;->a(Landroid/widget/PopupWindow;Landroid/graphics/Rect;)V

    .line 409
    .line 410
    .line 411
    :cond_1c
    :goto_f
    iget-object v0, p0, Lmm1;->k0:Landroid/view/View;

    .line 412
    .line 413
    iget v1, p0, Lmm1;->b0:I

    .line 414
    .line 415
    iget v4, p0, Lmm1;->c0:I

    .line 416
    .line 417
    iget v5, p0, Lmm1;->h0:I

    .line 418
    .line 419
    invoke-virtual {v3, v0, v1, v4, v5}, Landroid/widget/PopupWindow;->showAsDropDown(Landroid/view/View;III)V

    .line 420
    .line 421
    .line 422
    iget-object v0, p0, Lmm1;->Y:Lki0;

    .line 423
    .line 424
    invoke-virtual {v0, v10}, Landroid/widget/AdapterView;->setSelection(I)V

    .line 425
    .line 426
    .line 427
    iget-boolean v0, p0, Lmm1;->t0:Z

    .line 428
    .line 429
    if-eqz v0, :cond_1d

    .line 430
    .line 431
    iget-object v0, p0, Lmm1;->Y:Lki0;

    .line 432
    .line 433
    invoke-virtual {v0}, Lki0;->isInTouchMode()Z

    .line 434
    .line 435
    .line 436
    move-result v0

    .line 437
    if-eqz v0, :cond_1e

    .line 438
    .line 439
    :cond_1d
    iget-object v0, p0, Lmm1;->Y:Lki0;

    .line 440
    .line 441
    if-eqz v0, :cond_1e

    .line 442
    .line 443
    invoke-virtual {v0, v2}, Lki0;->setListSelectionHidden(Z)V

    .line 444
    .line 445
    .line 446
    invoke-virtual {v0}, Landroid/view/View;->requestLayout()V

    .line 447
    .line 448
    .line 449
    :cond_1e
    iget-boolean v0, p0, Lmm1;->t0:Z

    .line 450
    .line 451
    if-nez v0, :cond_1f

    .line 452
    .line 453
    iget-object v0, p0, Lmm1;->q0:Landroid/os/Handler;

    .line 454
    .line 455
    iget-object p0, p0, Lmm1;->p0:Lim1;

    .line 456
    .line 457
    invoke-virtual {v0, p0}, Landroid/os/Handler;->post(Ljava/lang/Runnable;)Z

    .line 458
    .line 459
    .line 460
    :cond_1f
    return-void
.end method
