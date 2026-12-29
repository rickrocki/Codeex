.class final Lio/ratex/RaTeXView$rerender$1;
.super Lht2;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Lkotlin/jvm/functions/Function2;


# annotations
.annotation system Ldalvik/annotation/EnclosingMethod;
    value = Lio/ratex/RaTeXView;->rerender()V
.end annotation

.annotation system Ldalvik/annotation/InnerClass;
    accessFlags = 0x18
    name = null
.end annotation

.annotation system Ldalvik/annotation/Signature;
    value = {
        "Lht2;",
        "Lkotlin/jvm/functions/Function2;"
    }
.end annotation

.annotation runtime Lua0;
    c = "io.ratex.RaTeXView$rerender$1"
    f = "RaTeXView.kt"
    l = {
        0x9f,
        0xa0
    }
    m = "invokeSuspend"
.end annotation


# instance fields
.field label:I

.field final synthetic this$0:Lio/ratex/RaTeXView;


# direct methods
.method public constructor <init>(Lio/ratex/RaTeXView;Lq60;)V
    .locals 0
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "(",
            "Lio/ratex/RaTeXView;",
            "Lq60;",
            ")V"
        }
    .end annotation

    .line 1
    iput-object p1, p0, Lio/ratex/RaTeXView$rerender$1;->this$0:Lio/ratex/RaTeXView;

    .line 2
    .line 3
    const/4 p1, 0x2

    .line 4
    invoke-direct {p0, p1, p2}, Lht2;-><init>(ILq60;)V

    .line 5
    .line 6
    .line 7
    return-void
.end method

.method public static synthetic d(Lio/ratex/RaTeXView;)V
    .locals 0

    .line 1
    invoke-static {p0}, Lio/ratex/RaTeXView$rerender$1;->invokeSuspend$lambda$0(Lio/ratex/RaTeXView;)V

    .line 2
    .line 3
    .line 4
    return-void
.end method

.method public static synthetic e(Lio/ratex/RaTeXView;)V
    .locals 0

    .line 1
    invoke-static {p0}, Lio/ratex/RaTeXView$rerender$1;->invokeSuspend$lambda$1(Lio/ratex/RaTeXView;)V

    .line 2
    .line 3
    .line 4
    return-void
.end method

.method public static synthetic f(Lio/ratex/RaTeXView;)V
    .locals 0

    .line 1
    invoke-static {p0}, Lio/ratex/RaTeXView$rerender$1;->invokeSuspend$lambda$2(Lio/ratex/RaTeXView;)V

    .line 2
    .line 3
    .line 4
    return-void
.end method

.method private static final invokeSuspend$lambda$0(Lio/ratex/RaTeXView;)V
    .locals 0

    .line 1
    invoke-virtual {p0}, Landroid/view/View;->requestLayout()V

    .line 2
    .line 3
    .line 4
    invoke-virtual {p0}, Landroid/view/View;->invalidate()V

    .line 5
    .line 6
    .line 7
    return-void
.end method

.method private static final invokeSuspend$lambda$1(Lio/ratex/RaTeXView;)V
    .locals 0

    .line 1
    invoke-virtual {p0}, Landroid/view/View;->requestLayout()V

    .line 2
    .line 3
    .line 4
    invoke-virtual {p0}, Landroid/view/View;->invalidate()V

    .line 5
    .line 6
    .line 7
    return-void
.end method

.method private static final invokeSuspend$lambda$2(Lio/ratex/RaTeXView;)V
    .locals 0

    .line 1
    invoke-virtual {p0}, Landroid/view/View;->requestLayout()V

    .line 2
    .line 3
    .line 4
    invoke-virtual {p0}, Landroid/view/View;->invalidate()V

    .line 5
    .line 6
    .line 7
    return-void
.end method


# virtual methods
.method public final create(Ljava/lang/Object;Lq60;)Lq60;
    .locals 0
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "(",
            "Ljava/lang/Object;",
            "Lq60;",
            ")",
            "Lq60;"
        }
    .end annotation

    .line 1
    new-instance p1, Lio/ratex/RaTeXView$rerender$1;

    .line 2
    .line 3
    iget-object p0, p0, Lio/ratex/RaTeXView$rerender$1;->this$0:Lio/ratex/RaTeXView;

    .line 4
    .line 5
    invoke-direct {p1, p0, p2}, Lio/ratex/RaTeXView$rerender$1;-><init>(Lio/ratex/RaTeXView;Lq60;)V

    .line 6
    .line 7
    .line 8
    return-object p1
.end method

.method public bridge synthetic invoke(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;
    .locals 0

    .line 14
    check-cast p1, Lp70;

    check-cast p2, Lq60;

    invoke-virtual {p0, p1, p2}, Lio/ratex/RaTeXView$rerender$1;->invoke(Lp70;Lq60;)Ljava/lang/Object;

    move-result-object p0

    return-object p0
.end method

.method public final invoke(Lp70;Lq60;)Ljava/lang/Object;
    .locals 0
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "(",
            "Lp70;",
            "Lq60;",
            ")",
            "Ljava/lang/Object;"
        }
    .end annotation

    .line 1
    invoke-virtual {p0, p1, p2}, Lio/ratex/RaTeXView$rerender$1;->create(Ljava/lang/Object;Lq60;)Lq60;

    .line 2
    .line 3
    .line 4
    move-result-object p0

    .line 5
    check-cast p0, Lio/ratex/RaTeXView$rerender$1;

    .line 6
    .line 7
    sget-object p1, Ln13;->a:Ln13;

    .line 8
    .line 9
    invoke-virtual {p0, p1}, Lio/ratex/RaTeXView$rerender$1;->invokeSuspend(Ljava/lang/Object;)Ljava/lang/Object;

    .line 10
    .line 11
    .line 12
    move-result-object p0

    .line 13
    return-object p0
.end method

.method public final invokeSuspend(Ljava/lang/Object;)Ljava/lang/Object;
    .locals 7

    .line 1
    iget v0, p0, Lio/ratex/RaTeXView$rerender$1;->label:I

    .line 2
    .line 3
    const/4 v1, 0x2

    .line 4
    const/4 v2, 0x1

    .line 5
    const/4 v3, 0x0

    .line 6
    sget-object v4, Lq70;->W:Lq70;

    .line 7
    .line 8
    if-eqz v0, :cond_2

    .line 9
    .line 10
    if-eq v0, v2, :cond_1

    .line 11
    .line 12
    if-ne v0, v1, :cond_0

    .line 13
    .line 14
    :try_start_0
    invoke-static {p1}, Lpw3;->c(Ljava/lang/Object;)V
    :try_end_0
    .catch Ljava/util/concurrent/CancellationException; {:try_start_0 .. :try_end_0} :catch_1
    .catch Lio/ratex/RaTeXException; {:try_start_0 .. :try_end_0} :catch_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    .line 15
    .line 16
    .line 17
    goto :goto_1

    .line 18
    :cond_0
    const-string p0, "call to \'resume\' before \'invoke\' with coroutine"

    .line 19
    .line 20
    invoke-static {p0}, Lyt2;->d(Ljava/lang/String;)V

    .line 21
    .line 22
    .line 23
    return-object v3

    .line 24
    :cond_1
    :try_start_1
    invoke-static {p1}, Lpw3;->c(Ljava/lang/Object;)V
    :try_end_1
    .catch Ljava/util/concurrent/CancellationException; {:try_start_1 .. :try_end_1} :catch_1
    .catch Lio/ratex/RaTeXException; {:try_start_1 .. :try_end_1} :catch_0
    .catchall {:try_start_1 .. :try_end_1} :catchall_0

    .line 25
    .line 26
    .line 27
    goto :goto_0

    .line 28
    :cond_2
    invoke-static {p1}, Lpw3;->c(Ljava/lang/Object;)V

    .line 29
    .line 30
    .line 31
    :try_start_2
    sget-object p1, Lhg0;->a:Lec0;

    .line 32
    .line 33
    sget-object p1, Lac0;->Y:Lac0;

    .line 34
    .line 35
    new-instance v0, Lio/ratex/RaTeXView$rerender$1$1;

    .line 36
    .line 37
    iget-object v5, p0, Lio/ratex/RaTeXView$rerender$1;->this$0:Lio/ratex/RaTeXView;

    .line 38
    .line 39
    invoke-direct {v0, v5, v3}, Lio/ratex/RaTeXView$rerender$1$1;-><init>(Lio/ratex/RaTeXView;Lq60;)V

    .line 40
    .line 41
    .line 42
    iput v2, p0, Lio/ratex/RaTeXView$rerender$1;->label:I

    .line 43
    .line 44
    invoke-static {p1, v0, p0}, Lwv3;->d(Lg70;Lkotlin/jvm/functions/Function2;Lq60;)Ljava/lang/Object;

    .line 45
    .line 46
    .line 47
    move-result-object p1

    .line 48
    if-eq p1, v4, :cond_3

    .line 49
    .line 50
    :goto_0
    sget-object p1, Lio/ratex/RaTeXEngine;->INSTANCE:Lio/ratex/RaTeXEngine;

    .line 51
    .line 52
    iget-object v0, p0, Lio/ratex/RaTeXView$rerender$1;->this$0:Lio/ratex/RaTeXView;

    .line 53
    .line 54
    invoke-virtual {v0}, Lio/ratex/RaTeXView;->getLatex()Ljava/lang/String;

    .line 55
    .line 56
    .line 57
    move-result-object v0

    .line 58
    iget-object v5, p0, Lio/ratex/RaTeXView$rerender$1;->this$0:Lio/ratex/RaTeXView;

    .line 59
    .line 60
    invoke-virtual {v5}, Lio/ratex/RaTeXView;->getDisplayMode()Z

    .line 61
    .line 62
    .line 63
    move-result v5

    .line 64
    iget-object v6, p0, Lio/ratex/RaTeXView$rerender$1;->this$0:Lio/ratex/RaTeXView;

    .line 65
    .line 66
    invoke-virtual {v6}, Lio/ratex/RaTeXView;->getColor()I

    .line 67
    .line 68
    .line 69
    move-result v6

    .line 70
    iput v1, p0, Lio/ratex/RaTeXView$rerender$1;->label:I

    .line 71
    .line 72
    invoke-virtual {p1, v0, v5, v6, p0}, Lio/ratex/RaTeXEngine;->parse(Ljava/lang/String;ZILq60;)Ljava/lang/Object;

    .line 73
    .line 74
    .line 75
    move-result-object p1

    .line 76
    if-ne p1, v4, :cond_4

    .line 77
    .line 78
    :cond_3
    return-object v4

    .line 79
    :cond_4
    :goto_1
    check-cast p1, Lio/ratex/DisplayList;

    .line 80
    .line 81
    iget-object v0, p0, Lio/ratex/RaTeXView$rerender$1;->this$0:Lio/ratex/RaTeXView;

    .line 82
    .line 83
    invoke-virtual {v0}, Lio/ratex/RaTeXView;->getFontSize()F

    .line 84
    .line 85
    .line 86
    move-result v0

    .line 87
    iget-object v4, p0, Lio/ratex/RaTeXView$rerender$1;->this$0:Lio/ratex/RaTeXView;

    .line 88
    .line 89
    invoke-virtual {v4}, Landroid/view/View;->getContext()Landroid/content/Context;

    .line 90
    .line 91
    .line 92
    move-result-object v4

    .line 93
    invoke-virtual {v4}, Landroid/content/Context;->getResources()Landroid/content/res/Resources;

    .line 94
    .line 95
    .line 96
    move-result-object v4

    .line 97
    invoke-virtual {v4}, Landroid/content/res/Resources;->getDisplayMetrics()Landroid/util/DisplayMetrics;

    .line 98
    .line 99
    .line 100
    move-result-object v4

    .line 101
    iget v4, v4, Landroid/util/DisplayMetrics;->density:F

    .line 102
    .line 103
    mul-float/2addr v0, v4

    .line 104
    iget-object v4, p0, Lio/ratex/RaTeXView$rerender$1;->this$0:Lio/ratex/RaTeXView;

    .line 105
    .line 106
    new-instance v5, Lio/ratex/RaTeXRenderer;

    .line 107
    .line 108
    sget-object v6, Lio/ratex/RaTeXView$rerender$1$2;->INSTANCE:Lio/ratex/RaTeXView$rerender$1$2;

    .line 109
    .line 110
    invoke-direct {v5, p1, v0, v6}, Lio/ratex/RaTeXRenderer;-><init>(Lio/ratex/DisplayList;FLkotlin/jvm/functions/Function1;)V

    .line 111
    .line 112
    .line 113
    invoke-static {v4, v5}, Lio/ratex/RaTeXView;->access$setRenderer$p(Lio/ratex/RaTeXView;Lio/ratex/RaTeXRenderer;)V

    .line 114
    .line 115
    .line 116
    iget-object p1, p0, Lio/ratex/RaTeXView$rerender$1;->this$0:Lio/ratex/RaTeXView;

    .line 117
    .line 118
    new-instance v0, Lio/ratex/a;

    .line 119
    .line 120
    const/4 v4, 0x0

    .line 121
    invoke-direct {v0, p1, v4}, Lio/ratex/a;-><init>(Lio/ratex/RaTeXView;B)V

    .line 122
    .line 123
    .line 124
    invoke-virtual {p1, v0}, Landroid/view/View;->post(Ljava/lang/Runnable;)Z
    :try_end_2
    .catch Ljava/util/concurrent/CancellationException; {:try_start_2 .. :try_end_2} :catch_1
    .catch Lio/ratex/RaTeXException; {:try_start_2 .. :try_end_2} :catch_0
    .catchall {:try_start_2 .. :try_end_2} :catchall_0

    .line 125
    .line 126
    .line 127
    goto :goto_2

    .line 128
    :catchall_0
    move-exception p1

    .line 129
    iget-object v0, p0, Lio/ratex/RaTeXView$rerender$1;->this$0:Lio/ratex/RaTeXView;

    .line 130
    .line 131
    invoke-static {v0, v3}, Lio/ratex/RaTeXView;->access$setRenderer$p(Lio/ratex/RaTeXView;Lio/ratex/RaTeXRenderer;)V

    .line 132
    .line 133
    .line 134
    iget-object v0, p0, Lio/ratex/RaTeXView$rerender$1;->this$0:Lio/ratex/RaTeXView;

    .line 135
    .line 136
    new-instance v2, Lio/ratex/a;

    .line 137
    .line 138
    invoke-direct {v2, v0, v1}, Lio/ratex/a;-><init>(Lio/ratex/RaTeXView;B)V

    .line 139
    .line 140
    .line 141
    invoke-virtual {v0, v2}, Landroid/view/View;->post(Ljava/lang/Runnable;)Z

    .line 142
    .line 143
    .line 144
    iget-object p0, p0, Lio/ratex/RaTeXView$rerender$1;->this$0:Lio/ratex/RaTeXView;

    .line 145
    .line 146
    invoke-virtual {p0}, Lio/ratex/RaTeXView;->getOnError()Lkotlin/jvm/functions/Function1;

    .line 147
    .line 148
    .line 149
    move-result-object p0

    .line 150
    if-eqz p0, :cond_6

    .line 151
    .line 152
    new-instance v0, Lio/ratex/RaTeXException;

    .line 153
    .line 154
    invoke-virtual {p1}, Ljava/lang/Throwable;->getMessage()Ljava/lang/String;

    .line 155
    .line 156
    .line 157
    move-result-object p1

    .line 158
    if-nez p1, :cond_5

    .line 159
    .line 160
    const-string p1, "unknown error"

    .line 161
    .line 162
    :cond_5
    invoke-direct {v0, p1}, Lio/ratex/RaTeXException;-><init>(Ljava/lang/String;)V

    .line 163
    .line 164
    .line 165
    invoke-interface {p0, v0}, Lkotlin/jvm/functions/Function1;->invoke(Ljava/lang/Object;)Ljava/lang/Object;

    .line 166
    .line 167
    .line 168
    goto :goto_2

    .line 169
    :catch_0
    move-exception p1

    .line 170
    iget-object v0, p0, Lio/ratex/RaTeXView$rerender$1;->this$0:Lio/ratex/RaTeXView;

    .line 171
    .line 172
    invoke-static {v0, v3}, Lio/ratex/RaTeXView;->access$setRenderer$p(Lio/ratex/RaTeXView;Lio/ratex/RaTeXRenderer;)V

    .line 173
    .line 174
    .line 175
    iget-object v0, p0, Lio/ratex/RaTeXView$rerender$1;->this$0:Lio/ratex/RaTeXView;

    .line 176
    .line 177
    new-instance v1, Lio/ratex/a;

    .line 178
    .line 179
    invoke-direct {v1, v0, v2}, Lio/ratex/a;-><init>(Lio/ratex/RaTeXView;B)V

    .line 180
    .line 181
    .line 182
    invoke-virtual {v0, v1}, Landroid/view/View;->post(Ljava/lang/Runnable;)Z

    .line 183
    .line 184
    .line 185
    iget-object p0, p0, Lio/ratex/RaTeXView$rerender$1;->this$0:Lio/ratex/RaTeXView;

    .line 186
    .line 187
    invoke-virtual {p0}, Lio/ratex/RaTeXView;->getOnError()Lkotlin/jvm/functions/Function1;

    .line 188
    .line 189
    .line 190
    move-result-object p0

    .line 191
    if-eqz p0, :cond_6

    .line 192
    .line 193
    invoke-interface {p0, p1}, Lkotlin/jvm/functions/Function1;->invoke(Ljava/lang/Object;)Ljava/lang/Object;

    .line 194
    .line 195
    .line 196
    :cond_6
    :goto_2
    sget-object p0, Ln13;->a:Ln13;

    .line 197
    .line 198
    return-object p0

    .line 199
    :catch_1
    move-exception p0

    .line 200
    throw p0
.end method
