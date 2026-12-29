.class public final Lcom/facebook/react/views/scroll/MaintainVisibleScrollPositionHelper;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Lcom/facebook/react/bridge/UIManagerListener;


# annotations
.annotation system Ldalvik/annotation/MemberClasses;
    value = {
        Lcom/facebook/react/views/scroll/MaintainVisibleScrollPositionHelper$Config;
    }
.end annotation

.annotation system Ldalvik/annotation/Signature;
    value = {
        "<ScrollViewT:",
        "Landroid/view/ViewGroup;",
        ":",
        "Lcom/facebook/react/views/scroll/ReactScrollViewHelper$HasScrollEventThrottle;",
        ":",
        "Lcom/facebook/react/views/scroll/ReactScrollViewHelper$HasSmoothScroll;",
        ">",
        "Ljava/lang/Object;",
        "Lcom/facebook/react/bridge/UIManagerListener;"
    }
.end annotation


# instance fields
.field private config:Lcom/facebook/react/views/scroll/MaintainVisibleScrollPositionHelper$Config;

.field private firstVisibleViewRef:Ljava/lang/ref/WeakReference;
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "Ljava/lang/ref/WeakReference<",
            "Landroid/view/View;",
            ">;"
        }
    .end annotation
.end field

.field private final horizontal:Z

.field private isListening:Z

.field private prevFirstVisibleFrame:Landroid/graphics/Rect;

.field private final scrollView:Landroid/view/ViewGroup;
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "TScrollViewT;"
        }
    .end annotation
.end field


# direct methods
.method public constructor <init>(Landroid/view/ViewGroup;Z)V
    .locals 0
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "(TScrollViewT;Z)V"
        }
    .end annotation

    .line 1
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 2
    .line 3
    .line 4
    iput-object p1, p0, Lcom/facebook/react/views/scroll/MaintainVisibleScrollPositionHelper;->scrollView:Landroid/view/ViewGroup;

    .line 5
    .line 6
    iput-boolean p2, p0, Lcom/facebook/react/views/scroll/MaintainVisibleScrollPositionHelper;->horizontal:Z

    .line 7
    .line 8
    return-void
.end method

.method public static synthetic a(Lcom/facebook/react/views/view/ReactViewGroup;Landroid/view/View;)Ljava/lang/Comparable;
    .locals 0

    .line 1
    invoke-static {p0, p1}, Lcom/facebook/react/views/scroll/MaintainVisibleScrollPositionHelper;->computeTargetView$lambda$2(Lcom/facebook/react/views/view/ReactViewGroup;Landroid/view/View;)Ljava/lang/Comparable;

    .line 2
    .line 3
    .line 4
    move-result-object p0

    .line 5
    return-object p0
.end method

.method public static synthetic b(Lcom/facebook/react/views/scroll/MaintainVisibleScrollPositionHelper;Landroid/view/View;)Ljava/lang/Comparable;
    .locals 0

    .line 1
    invoke-static {p0, p1}, Lcom/facebook/react/views/scroll/MaintainVisibleScrollPositionHelper;->computeTargetView$lambda$1(Lcom/facebook/react/views/scroll/MaintainVisibleScrollPositionHelper;Landroid/view/View;)Ljava/lang/Comparable;

    .line 2
    .line 3
    .line 4
    move-result-object p0

    .line 5
    return-object p0
.end method

.method public static synthetic c(Lcom/facebook/react/views/scroll/MaintainVisibleScrollPositionHelper;)V
    .locals 0

    .line 1
    invoke-static {p0}, Lcom/facebook/react/views/scroll/MaintainVisibleScrollPositionHelper;->willDispatchViewUpdates$lambda$0(Lcom/facebook/react/views/scroll/MaintainVisibleScrollPositionHelper;)V

    .line 2
    .line 3
    .line 4
    return-void
.end method

.method private final computeTargetView()V
    .locals 11

    .line 1
    iget-object v0, p0, Lcom/facebook/react/views/scroll/MaintainVisibleScrollPositionHelper;->config:Lcom/facebook/react/views/scroll/MaintainVisibleScrollPositionHelper$Config;

    .line 2
    .line 3
    if-eqz v0, :cond_9

    .line 4
    .line 5
    iget-object v1, p0, Lcom/facebook/react/views/scroll/MaintainVisibleScrollPositionHelper;->scrollView:Landroid/view/ViewGroup;

    .line 6
    .line 7
    if-eqz v1, :cond_9

    .line 8
    .line 9
    invoke-direct {p0}, Lcom/facebook/react/views/scroll/MaintainVisibleScrollPositionHelper;->getContentView()Lcom/facebook/react/views/view/ReactViewGroup;

    .line 10
    .line 11
    .line 12
    move-result-object v2

    .line 13
    if-eqz v2, :cond_9

    .line 14
    .line 15
    invoke-virtual {v2}, Landroid/view/ViewGroup;->getChildCount()I

    .line 16
    .line 17
    .line 18
    move-result v3

    .line 19
    new-instance v4, Ljava/util/ArrayList;

    .line 20
    .line 21
    invoke-direct {v4, v3}, Ljava/util/ArrayList;-><init>(I)V

    .line 22
    .line 23
    .line 24
    const/4 v5, 0x0

    .line 25
    move v6, v5

    .line 26
    :goto_0
    if-ge v6, v3, :cond_0

    .line 27
    .line 28
    invoke-virtual {v2, v6}, Landroid/view/ViewGroup;->getChildAt(I)Landroid/view/View;

    .line 29
    .line 30
    .line 31
    move-result-object v7

    .line 32
    invoke-virtual {v4, v7}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z

    .line 33
    .line 34
    .line 35
    add-int/lit8 v6, v6, 0x1

    .line 36
    .line 37
    goto :goto_0

    .line 38
    :cond_0
    invoke-virtual {v0}, Lcom/facebook/react/views/scroll/MaintainVisibleScrollPositionHelper$Config;->getMinIndexForVisible()I

    .line 39
    .line 40
    .line 41
    move-result v3

    .line 42
    const/4 v6, 0x1

    .line 43
    if-lez v3, :cond_1

    .line 44
    .line 45
    new-instance v3, Lj;

    .line 46
    .line 47
    const/16 v7, 0x12

    .line 48
    .line 49
    invoke-direct {v3, p0, v7}, Lj;-><init>(Ljava/lang/Object;B)V

    .line 50
    .line 51
    .line 52
    new-instance v7, Lj;

    .line 53
    .line 54
    const/16 v8, 0x13

    .line 55
    .line 56
    invoke-direct {v7, v2, v8}, Lj;-><init>(Ljava/lang/Object;B)V

    .line 57
    .line 58
    .line 59
    const/4 v2, 0x2

    .line 60
    new-array v2, v2, [Lkotlin/jvm/functions/Function1;

    .line 61
    .line 62
    aput-object v3, v2, v5

    .line 63
    .line 64
    aput-object v7, v2, v6

    .line 65
    .line 66
    new-instance v3, Lac;

    .line 67
    .line 68
    invoke-direct {v3, v2, v6}, Lac;-><init>(Ljava/lang/Object;B)V

    .line 69
    .line 70
    .line 71
    invoke-static {v4, v3}, Lp20;->Q(Ljava/util/Collection;Ljava/util/Comparator;)Ljava/util/List;

    .line 72
    .line 73
    .line 74
    move-result-object v4

    .line 75
    :cond_1
    invoke-virtual {v0}, Lcom/facebook/react/views/scroll/MaintainVisibleScrollPositionHelper$Config;->getMinIndexForVisible()I

    .line 76
    .line 77
    .line 78
    move-result v2

    .line 79
    invoke-interface {v4}, Ljava/util/List;->size()I

    .line 80
    .line 81
    .line 82
    move-result v3

    .line 83
    if-ge v2, v3, :cond_9

    .line 84
    .line 85
    iget-boolean v2, p0, Lcom/facebook/react/views/scroll/MaintainVisibleScrollPositionHelper;->horizontal:Z

    .line 86
    .line 87
    if-eqz v2, :cond_2

    .line 88
    .line 89
    invoke-virtual {v1}, Landroid/view/View;->getScrollX()I

    .line 90
    .line 91
    .line 92
    move-result v1

    .line 93
    goto :goto_1

    .line 94
    :cond_2
    invoke-virtual {v1}, Landroid/view/View;->getScrollY()I

    .line 95
    .line 96
    .line 97
    move-result v1

    .line 98
    :goto_1
    invoke-virtual {v0}, Lcom/facebook/react/views/scroll/MaintainVisibleScrollPositionHelper$Config;->getMinIndexForVisible()I

    .line 99
    .line 100
    .line 101
    move-result v2

    .line 102
    invoke-interface {v4}, Ljava/util/List;->size()I

    .line 103
    .line 104
    .line 105
    move-result v3

    .line 106
    const/4 v5, 0x0

    .line 107
    const v7, 0x7f7fffff    # Float.MAX_VALUE

    .line 108
    .line 109
    .line 110
    :goto_2
    if-ge v2, v3, :cond_8

    .line 111
    .line 112
    invoke-interface {v4, v2}, Ljava/util/List;->get(I)Ljava/lang/Object;

    .line 113
    .line 114
    .line 115
    move-result-object v8

    .line 116
    check-cast v8, Landroid/view/View;

    .line 117
    .line 118
    iget-boolean v9, p0, Lcom/facebook/react/views/scroll/MaintainVisibleScrollPositionHelper;->horizontal:Z

    .line 119
    .line 120
    if-eqz v9, :cond_3

    .line 121
    .line 122
    invoke-virtual {v8}, Landroid/view/View;->getX()F

    .line 123
    .line 124
    .line 125
    move-result v9

    .line 126
    invoke-virtual {v8}, Landroid/view/View;->getWidth()I

    .line 127
    .line 128
    .line 129
    move-result v10

    .line 130
    :goto_3
    int-to-float v10, v10

    .line 131
    add-float/2addr v9, v10

    .line 132
    goto :goto_4

    .line 133
    :cond_3
    invoke-virtual {v8}, Landroid/view/View;->getY()F

    .line 134
    .line 135
    .line 136
    move-result v9

    .line 137
    invoke-virtual {v8}, Landroid/view/View;->getHeight()I

    .line 138
    .line 139
    .line 140
    move-result v10

    .line 141
    goto :goto_3

    .line 142
    :goto_4
    invoke-virtual {v0}, Lcom/facebook/react/views/scroll/MaintainVisibleScrollPositionHelper$Config;->getMinIndexForVisible()I

    .line 143
    .line 144
    .line 145
    move-result v10

    .line 146
    if-ne v2, v10, :cond_4

    .line 147
    .line 148
    invoke-virtual {v8}, Landroid/view/View;->getWidth()I

    .line 149
    .line 150
    .line 151
    move-result v10

    .line 152
    if-nez v10, :cond_4

    .line 153
    .line 154
    invoke-virtual {v8}, Landroid/view/View;->getHeight()I

    .line 155
    .line 156
    .line 157
    move-result v10

    .line 158
    if-nez v10, :cond_4

    .line 159
    .line 160
    int-to-float v10, v1

    .line 161
    cmpl-float v10, v9, v10

    .line 162
    .line 163
    if-lez v10, :cond_4

    .line 164
    .line 165
    move-object v5, v8

    .line 166
    goto :goto_5

    .line 167
    :cond_4
    int-to-float v10, v1

    .line 168
    cmpl-float v10, v9, v10

    .line 169
    .line 170
    if-lez v10, :cond_5

    .line 171
    .line 172
    cmpg-float v10, v9, v7

    .line 173
    .line 174
    if-ltz v10, :cond_6

    .line 175
    .line 176
    :cond_5
    if-nez v5, :cond_7

    .line 177
    .line 178
    invoke-interface {v4}, Ljava/util/List;->size()I

    .line 179
    .line 180
    .line 181
    move-result v10

    .line 182
    sub-int/2addr v10, v6

    .line 183
    if-ne v2, v10, :cond_7

    .line 184
    .line 185
    :cond_6
    move-object v5, v8

    .line 186
    move v7, v9

    .line 187
    :cond_7
    add-int/lit8 v2, v2, 0x1

    .line 188
    .line 189
    goto :goto_2

    .line 190
    :cond_8
    :goto_5
    if-nez v5, :cond_a

    .line 191
    .line 192
    :cond_9
    return-void

    .line 193
    :cond_a
    new-instance v0, Ljava/lang/ref/WeakReference;

    .line 194
    .line 195
    invoke-direct {v0, v5}, Ljava/lang/ref/WeakReference;-><init>(Ljava/lang/Object;)V

    .line 196
    .line 197
    .line 198
    iput-object v0, p0, Lcom/facebook/react/views/scroll/MaintainVisibleScrollPositionHelper;->firstVisibleViewRef:Ljava/lang/ref/WeakReference;

    .line 199
    .line 200
    new-instance v0, Landroid/graphics/Rect;

    .line 201
    .line 202
    invoke-direct {v0}, Landroid/graphics/Rect;-><init>()V

    .line 203
    .line 204
    .line 205
    invoke-virtual {v5, v0}, Landroid/view/View;->getHitRect(Landroid/graphics/Rect;)V

    .line 206
    .line 207
    .line 208
    iput-object v0, p0, Lcom/facebook/react/views/scroll/MaintainVisibleScrollPositionHelper;->prevFirstVisibleFrame:Landroid/graphics/Rect;

    .line 209
    .line 210
    return-void
.end method

.method private static final computeTargetView$lambda$1(Lcom/facebook/react/views/scroll/MaintainVisibleScrollPositionHelper;Landroid/view/View;)Ljava/lang/Comparable;
    .locals 0

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    iget-boolean p0, p0, Lcom/facebook/react/views/scroll/MaintainVisibleScrollPositionHelper;->horizontal:Z

    .line 5
    .line 6
    if-eqz p0, :cond_0

    .line 7
    .line 8
    invoke-virtual {p1}, Landroid/view/View;->getX()F

    .line 9
    .line 10
    .line 11
    move-result p0

    .line 12
    :goto_0
    invoke-static {p0}, Ljava/lang/Float;->valueOf(F)Ljava/lang/Float;

    .line 13
    .line 14
    .line 15
    move-result-object p0

    .line 16
    return-object p0

    .line 17
    :cond_0
    invoke-virtual {p1}, Landroid/view/View;->getY()F

    .line 18
    .line 19
    .line 20
    move-result p0

    .line 21
    goto :goto_0
.end method

.method private static final computeTargetView$lambda$2(Lcom/facebook/react/views/view/ReactViewGroup;Landroid/view/View;)Ljava/lang/Comparable;
    .locals 0

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-virtual {p0, p1}, Landroid/view/ViewGroup;->indexOfChild(Landroid/view/View;)I

    .line 5
    .line 6
    .line 7
    move-result p0

    .line 8
    invoke-static {p0}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 9
    .line 10
    .line 11
    move-result-object p0

    .line 12
    return-object p0
.end method

.method private final getContentView()Lcom/facebook/react/views/view/ReactViewGroup;
    .locals 1

    .line 1
    iget-object p0, p0, Lcom/facebook/react/views/scroll/MaintainVisibleScrollPositionHelper;->scrollView:Landroid/view/ViewGroup;

    .line 2
    .line 3
    if-eqz p0, :cond_0

    .line 4
    .line 5
    const/4 v0, 0x0

    .line 6
    invoke-virtual {p0, v0}, Landroid/view/ViewGroup;->getChildAt(I)Landroid/view/View;

    .line 7
    .line 8
    .line 9
    move-result-object p0

    .line 10
    goto :goto_0

    .line 11
    :cond_0
    const/4 p0, 0x0

    .line 12
    :goto_0
    check-cast p0, Lcom/facebook/react/views/view/ReactViewGroup;

    .line 13
    .line 14
    return-object p0
.end method

.method private final getUIManager()Lcom/facebook/react/bridge/UIManager;
    .locals 3

    .line 1
    iget-object p0, p0, Lcom/facebook/react/views/scroll/MaintainVisibleScrollPositionHelper;->scrollView:Landroid/view/ViewGroup;

    .line 2
    .line 3
    const/4 v0, 0x0

    .line 4
    if-eqz p0, :cond_0

    .line 5
    .line 6
    invoke-virtual {p0}, Landroid/view/View;->getContext()Landroid/content/Context;

    .line 7
    .line 8
    .line 9
    move-result-object p0

    .line 10
    goto :goto_0

    .line 11
    :cond_0
    move-object p0, v0

    .line 12
    :goto_0
    check-cast p0, Lcom/facebook/react/bridge/ReactContext;

    .line 13
    .line 14
    const-string v1, "Required value was null."

    .line 15
    .line 16
    if-eqz p0, :cond_2

    .line 17
    .line 18
    const/4 v2, 0x2

    .line 19
    invoke-static {p0, v2}, Lcom/facebook/react/uimanager/UIManagerHelper;->getUIManager(Lcom/facebook/react/bridge/ReactContext;I)Lcom/facebook/react/bridge/UIManager;

    .line 20
    .line 21
    .line 22
    move-result-object p0

    .line 23
    if-eqz p0, :cond_1

    .line 24
    .line 25
    return-object p0

    .line 26
    :cond_1
    invoke-static {v1}, Lyt2;->d(Ljava/lang/String;)V

    .line 27
    .line 28
    .line 29
    return-object v0

    .line 30
    :cond_2
    invoke-static {v1}, Lyt2;->d(Ljava/lang/String;)V

    .line 31
    .line 32
    .line 33
    return-object v0
.end method

.method private final updateScrollPositionInternal()V
    .locals 8

    .line 1
    iget-object v0, p0, Lcom/facebook/react/views/scroll/MaintainVisibleScrollPositionHelper;->config:Lcom/facebook/react/views/scroll/MaintainVisibleScrollPositionHelper$Config;

    .line 2
    .line 3
    if-eqz v0, :cond_1

    .line 4
    .line 5
    iget-object v1, p0, Lcom/facebook/react/views/scroll/MaintainVisibleScrollPositionHelper;->firstVisibleViewRef:Ljava/lang/ref/WeakReference;

    .line 6
    .line 7
    if-eqz v1, :cond_1

    .line 8
    .line 9
    iget-object v2, p0, Lcom/facebook/react/views/scroll/MaintainVisibleScrollPositionHelper;->prevFirstVisibleFrame:Landroid/graphics/Rect;

    .line 10
    .line 11
    if-eqz v2, :cond_1

    .line 12
    .line 13
    invoke-virtual {v1}, Ljava/lang/ref/Reference;->get()Ljava/lang/Object;

    .line 14
    .line 15
    .line 16
    move-result-object v1

    .line 17
    check-cast v1, Landroid/view/View;

    .line 18
    .line 19
    if-eqz v1, :cond_1

    .line 20
    .line 21
    iget-object v3, p0, Lcom/facebook/react/views/scroll/MaintainVisibleScrollPositionHelper;->scrollView:Landroid/view/ViewGroup;

    .line 22
    .line 23
    if-eqz v3, :cond_1

    .line 24
    .line 25
    new-instance v4, Landroid/graphics/Rect;

    .line 26
    .line 27
    invoke-direct {v4}, Landroid/graphics/Rect;-><init>()V

    .line 28
    .line 29
    .line 30
    invoke-virtual {v1, v4}, Landroid/view/View;->getHitRect(Landroid/graphics/Rect;)V

    .line 31
    .line 32
    .line 33
    iget-boolean v1, p0, Lcom/facebook/react/views/scroll/MaintainVisibleScrollPositionHelper;->horizontal:Z

    .line 34
    .line 35
    const/4 v5, 0x0

    .line 36
    if-eqz v1, :cond_0

    .line 37
    .line 38
    iget v1, v4, Landroid/graphics/Rect;->left:I

    .line 39
    .line 40
    iget v2, v2, Landroid/graphics/Rect;->left:I

    .line 41
    .line 42
    sub-int/2addr v1, v2

    .line 43
    if-eqz v1, :cond_1

    .line 44
    .line 45
    invoke-virtual {v3}, Landroid/view/View;->getScrollX()I

    .line 46
    .line 47
    .line 48
    move-result v2

    .line 49
    move-object v6, v3

    .line 50
    check-cast v6, Lcom/facebook/react/views/scroll/ReactScrollViewHelper$HasSmoothScroll;

    .line 51
    .line 52
    add-int/2addr v1, v2

    .line 53
    invoke-virtual {v3}, Landroid/view/View;->getScrollY()I

    .line 54
    .line 55
    .line 56
    move-result v7

    .line 57
    invoke-interface {v6, v1, v7}, Lcom/facebook/react/views/scroll/ReactScrollViewHelper$HasSmoothScroll;->scrollToPreservingMomentum(II)V

    .line 58
    .line 59
    .line 60
    iput-object v4, p0, Lcom/facebook/react/views/scroll/MaintainVisibleScrollPositionHelper;->prevFirstVisibleFrame:Landroid/graphics/Rect;

    .line 61
    .line 62
    invoke-virtual {v0}, Lcom/facebook/react/views/scroll/MaintainVisibleScrollPositionHelper$Config;->getAutoScrollToTopThreshold()Ljava/lang/Integer;

    .line 63
    .line 64
    .line 65
    move-result-object p0

    .line 66
    if-eqz p0, :cond_1

    .line 67
    .line 68
    invoke-virtual {v0}, Lcom/facebook/react/views/scroll/MaintainVisibleScrollPositionHelper$Config;->getAutoScrollToTopThreshold()Ljava/lang/Integer;

    .line 69
    .line 70
    .line 71
    move-result-object p0

    .line 72
    invoke-virtual {p0}, Ljava/lang/Integer;->intValue()I

    .line 73
    .line 74
    .line 75
    move-result p0

    .line 76
    if-gt v2, p0, :cond_1

    .line 77
    .line 78
    invoke-virtual {v3}, Landroid/view/View;->getScrollY()I

    .line 79
    .line 80
    .line 81
    move-result p0

    .line 82
    invoke-interface {v6, v5, p0}, Lcom/facebook/react/views/scroll/ReactScrollViewHelper$HasSmoothScroll;->reactSmoothScrollTo(II)V

    .line 83
    .line 84
    .line 85
    return-void

    .line 86
    :cond_0
    iget v1, v4, Landroid/graphics/Rect;->top:I

    .line 87
    .line 88
    iget v2, v2, Landroid/graphics/Rect;->top:I

    .line 89
    .line 90
    sub-int/2addr v1, v2

    .line 91
    if-eqz v1, :cond_1

    .line 92
    .line 93
    invoke-virtual {v3}, Landroid/view/View;->getScrollY()I

    .line 94
    .line 95
    .line 96
    move-result v2

    .line 97
    move-object v6, v3

    .line 98
    check-cast v6, Lcom/facebook/react/views/scroll/ReactScrollViewHelper$HasSmoothScroll;

    .line 99
    .line 100
    invoke-virtual {v3}, Landroid/view/View;->getScrollX()I

    .line 101
    .line 102
    .line 103
    move-result v7

    .line 104
    add-int/2addr v1, v2

    .line 105
    invoke-interface {v6, v7, v1}, Lcom/facebook/react/views/scroll/ReactScrollViewHelper$HasSmoothScroll;->scrollToPreservingMomentum(II)V

    .line 106
    .line 107
    .line 108
    iput-object v4, p0, Lcom/facebook/react/views/scroll/MaintainVisibleScrollPositionHelper;->prevFirstVisibleFrame:Landroid/graphics/Rect;

    .line 109
    .line 110
    invoke-virtual {v0}, Lcom/facebook/react/views/scroll/MaintainVisibleScrollPositionHelper$Config;->getAutoScrollToTopThreshold()Ljava/lang/Integer;

    .line 111
    .line 112
    .line 113
    move-result-object p0

    .line 114
    if-eqz p0, :cond_1

    .line 115
    .line 116
    invoke-virtual {v0}, Lcom/facebook/react/views/scroll/MaintainVisibleScrollPositionHelper$Config;->getAutoScrollToTopThreshold()Ljava/lang/Integer;

    .line 117
    .line 118
    .line 119
    move-result-object p0

    .line 120
    invoke-virtual {p0}, Ljava/lang/Integer;->intValue()I

    .line 121
    .line 122
    .line 123
    move-result p0

    .line 124
    if-gt v2, p0, :cond_1

    .line 125
    .line 126
    invoke-virtual {v3}, Landroid/view/View;->getScrollX()I

    .line 127
    .line 128
    .line 129
    move-result p0

    .line 130
    invoke-interface {v6, p0, v5}, Lcom/facebook/react/views/scroll/ReactScrollViewHelper$HasSmoothScroll;->reactSmoothScrollTo(II)V

    .line 131
    .line 132
    .line 133
    :cond_1
    return-void
.end method

.method private static final willDispatchViewUpdates$lambda$0(Lcom/facebook/react/views/scroll/MaintainVisibleScrollPositionHelper;)V
    .locals 0

    .line 1
    invoke-direct {p0}, Lcom/facebook/react/views/scroll/MaintainVisibleScrollPositionHelper;->computeTargetView()V

    .line 2
    .line 3
    .line 4
    return-void
.end method


# virtual methods
.method public didDispatchMountItems(Lcom/facebook/react/bridge/UIManager;)V
    .locals 0

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    return-void
.end method

.method public didMountItems(Lcom/facebook/react/bridge/UIManager;)V
    .locals 0

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-direct {p0}, Lcom/facebook/react/views/scroll/MaintainVisibleScrollPositionHelper;->updateScrollPositionInternal()V

    .line 5
    .line 6
    .line 7
    return-void
.end method

.method public didScheduleMountItems(Lcom/facebook/react/bridge/UIManager;)V
    .locals 0

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    return-void
.end method

.method public final getConfig()Lcom/facebook/react/views/scroll/MaintainVisibleScrollPositionHelper$Config;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/facebook/react/views/scroll/MaintainVisibleScrollPositionHelper;->config:Lcom/facebook/react/views/scroll/MaintainVisibleScrollPositionHelper$Config;

    .line 2
    .line 3
    return-object p0
.end method

.method public final setConfig(Lcom/facebook/react/views/scroll/MaintainVisibleScrollPositionHelper$Config;)V
    .locals 0

    .line 1
    iput-object p1, p0, Lcom/facebook/react/views/scroll/MaintainVisibleScrollPositionHelper;->config:Lcom/facebook/react/views/scroll/MaintainVisibleScrollPositionHelper$Config;

    .line 2
    .line 3
    return-void
.end method

.method public final start()V
    .locals 1

    .line 1
    iget-boolean v0, p0, Lcom/facebook/react/views/scroll/MaintainVisibleScrollPositionHelper;->isListening:Z

    .line 2
    .line 3
    if-eqz v0, :cond_0

    .line 4
    .line 5
    return-void

    .line 6
    :cond_0
    const/4 v0, 0x1

    .line 7
    iput-boolean v0, p0, Lcom/facebook/react/views/scroll/MaintainVisibleScrollPositionHelper;->isListening:Z

    .line 8
    .line 9
    invoke-direct {p0}, Lcom/facebook/react/views/scroll/MaintainVisibleScrollPositionHelper;->getUIManager()Lcom/facebook/react/bridge/UIManager;

    .line 10
    .line 11
    .line 12
    move-result-object v0

    .line 13
    invoke-interface {v0, p0}, Lcom/facebook/react/bridge/UIManager;->addUIManagerEventListener(Lcom/facebook/react/bridge/UIManagerListener;)V

    .line 14
    .line 15
    .line 16
    return-void
.end method

.method public final stop()V
    .locals 1

    .line 1
    iget-boolean v0, p0, Lcom/facebook/react/views/scroll/MaintainVisibleScrollPositionHelper;->isListening:Z

    .line 2
    .line 3
    if-nez v0, :cond_0

    .line 4
    .line 5
    return-void

    .line 6
    :cond_0
    const/4 v0, 0x0

    .line 7
    iput-boolean v0, p0, Lcom/facebook/react/views/scroll/MaintainVisibleScrollPositionHelper;->isListening:Z

    .line 8
    .line 9
    const/4 v0, 0x0

    .line 10
    iput-object v0, p0, Lcom/facebook/react/views/scroll/MaintainVisibleScrollPositionHelper;->firstVisibleViewRef:Ljava/lang/ref/WeakReference;

    .line 11
    .line 12
    invoke-direct {p0}, Lcom/facebook/react/views/scroll/MaintainVisibleScrollPositionHelper;->getUIManager()Lcom/facebook/react/bridge/UIManager;

    .line 13
    .line 14
    .line 15
    move-result-object v0

    .line 16
    invoke-interface {v0, p0}, Lcom/facebook/react/bridge/UIManager;->removeUIManagerEventListener(Lcom/facebook/react/bridge/UIManagerListener;)V

    .line 17
    .line 18
    .line 19
    return-void
.end method

.method public willDispatchViewUpdates(Lcom/facebook/react/bridge/UIManager;)V
    .locals 1

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    new-instance p1, Ljw0;

    .line 5
    .line 6
    const/4 v0, 0x7

    .line 7
    invoke-direct {p1, p0, v0}, Ljw0;-><init>(Ljava/lang/Object;B)V

    .line 8
    .line 9
    .line 10
    invoke-static {p1}, Lcom/facebook/react/bridge/UiThreadUtil;->runOnUiThread(Ljava/lang/Runnable;)Z

    .line 11
    .line 12
    .line 13
    return-void
.end method

.method public willMountItems(Lcom/facebook/react/bridge/UIManager;)V
    .locals 0

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-direct {p0}, Lcom/facebook/react/views/scroll/MaintainVisibleScrollPositionHelper;->computeTargetView()V

    .line 5
    .line 6
    .line 7
    return-void
.end method
