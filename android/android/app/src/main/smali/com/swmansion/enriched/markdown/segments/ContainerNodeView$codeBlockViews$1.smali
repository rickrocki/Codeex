.class final Lcom/swmansion/enriched/markdown/segments/ContainerNodeView$codeBlockViews$1;
.super Lxe2;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Lkotlin/jvm/functions/Function2;


# annotations
.annotation system Ldalvik/annotation/EnclosingMethod;
    value = Lcom/swmansion/enriched/markdown/segments/ContainerNodeView;->codeBlockViews$com_dsh_mobile_react_native_enriched_markdown_release()Luj2;
.end annotation

.annotation system Ldalvik/annotation/InnerClass;
    accessFlags = 0x18
    name = null
.end annotation

.annotation system Ldalvik/annotation/Signature;
    value = {
        "Lxe2;",
        "Lkotlin/jvm/functions/Function2;"
    }
.end annotation

.annotation runtime Lua0;
    c = "com.swmansion.enriched.markdown.segments.ContainerNodeView$codeBlockViews$1"
    f = "ContainerNodeView.kt"
    l = {
        0x2c,
        0x2d
    }
    m = "invokeSuspend"
    v = 0x2
.end annotation


# instance fields
.field private synthetic L$0:Ljava/lang/Object;

.field L$1:Ljava/lang/Object;

.field L$2:Ljava/lang/Object;

.field L$3:Ljava/lang/Object;

.field L$4:Ljava/lang/Object;

.field label:I

.field final synthetic this$0:Lcom/swmansion/enriched/markdown/segments/ContainerNodeView;


# direct methods
.method public constructor <init>(Lcom/swmansion/enriched/markdown/segments/ContainerNodeView;Lq60;)V
    .locals 0
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "(",
            "Lcom/swmansion/enriched/markdown/segments/ContainerNodeView;",
            "Lq60;",
            ")V"
        }
    .end annotation

    .line 1
    iput-object p1, p0, Lcom/swmansion/enriched/markdown/segments/ContainerNodeView$codeBlockViews$1;->this$0:Lcom/swmansion/enriched/markdown/segments/ContainerNodeView;

    .line 2
    .line 3
    const/4 p1, 0x2

    .line 4
    invoke-direct {p0, p1, p2}, Lxe2;-><init>(ILq60;)V

    .line 5
    .line 6
    .line 7
    return-void
.end method


# virtual methods
.method public final create(Ljava/lang/Object;Lq60;)Lq60;
    .locals 1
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
    new-instance v0, Lcom/swmansion/enriched/markdown/segments/ContainerNodeView$codeBlockViews$1;

    .line 2
    .line 3
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/segments/ContainerNodeView$codeBlockViews$1;->this$0:Lcom/swmansion/enriched/markdown/segments/ContainerNodeView;

    .line 4
    .line 5
    invoke-direct {v0, p0, p2}, Lcom/swmansion/enriched/markdown/segments/ContainerNodeView$codeBlockViews$1;-><init>(Lcom/swmansion/enriched/markdown/segments/ContainerNodeView;Lq60;)V

    .line 6
    .line 7
    .line 8
    iput-object p1, v0, Lcom/swmansion/enriched/markdown/segments/ContainerNodeView$codeBlockViews$1;->L$0:Ljava/lang/Object;

    .line 9
    .line 10
    return-object v0
.end method

.method public bridge synthetic invoke(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;
    .locals 0

    .line 14
    check-cast p1, Lwj2;

    check-cast p2, Lq60;

    invoke-virtual {p0, p1, p2}, Lcom/swmansion/enriched/markdown/segments/ContainerNodeView$codeBlockViews$1;->invoke(Lwj2;Lq60;)Ljava/lang/Object;

    move-result-object p0

    return-object p0
.end method

.method public final invoke(Lwj2;Lq60;)Ljava/lang/Object;
    .locals 0
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "(",
            "Lwj2;",
            "Lq60;",
            ")",
            "Ljava/lang/Object;"
        }
    .end annotation

    .line 1
    invoke-virtual {p0, p1, p2}, Lcom/swmansion/enriched/markdown/segments/ContainerNodeView$codeBlockViews$1;->create(Ljava/lang/Object;Lq60;)Lq60;

    .line 2
    .line 3
    .line 4
    move-result-object p0

    .line 5
    check-cast p0, Lcom/swmansion/enriched/markdown/segments/ContainerNodeView$codeBlockViews$1;

    .line 6
    .line 7
    sget-object p1, Ln13;->a:Ln13;

    .line 8
    .line 9
    invoke-virtual {p0, p1}, Lcom/swmansion/enriched/markdown/segments/ContainerNodeView$codeBlockViews$1;->invokeSuspend(Ljava/lang/Object;)Ljava/lang/Object;

    .line 10
    .line 11
    .line 12
    move-result-object p0

    .line 13
    return-object p0
.end method

.method public final invokeSuspend(Ljava/lang/Object;)Ljava/lang/Object;
    .locals 9

    .line 1
    iget-object v0, p0, Lcom/swmansion/enriched/markdown/segments/ContainerNodeView$codeBlockViews$1;->L$0:Ljava/lang/Object;

    .line 2
    .line 3
    check-cast v0, Lwj2;

    .line 4
    .line 5
    invoke-static {p1}, Lpw3;->c(Ljava/lang/Object;)V

    .line 6
    .line 7
    .line 8
    iget p1, p0, Lcom/swmansion/enriched/markdown/segments/ContainerNodeView$codeBlockViews$1;->label:I

    .line 9
    .line 10
    const/4 v1, 0x1

    .line 11
    const/4 v2, 0x2

    .line 12
    const/4 v3, 0x0

    .line 13
    if-eqz p1, :cond_1

    .line 14
    .line 15
    if-eq p1, v1, :cond_0

    .line 16
    .line 17
    if-eq p1, v2, :cond_0

    .line 18
    .line 19
    const-string p0, "call to \'resume\' before \'invoke\' with coroutine"

    .line 20
    .line 21
    invoke-static {p0}, Lyt2;->d(Ljava/lang/String;)V

    .line 22
    .line 23
    .line 24
    return-object v3

    .line 25
    :cond_0
    iget-object p1, p0, Lcom/swmansion/enriched/markdown/segments/ContainerNodeView$codeBlockViews$1;->L$4:Ljava/lang/Object;

    .line 26
    .line 27
    check-cast p1, Landroid/view/View;

    .line 28
    .line 29
    iget-object p1, p0, Lcom/swmansion/enriched/markdown/segments/ContainerNodeView$codeBlockViews$1;->L$2:Ljava/lang/Object;

    .line 30
    .line 31
    check-cast p1, Ljava/util/Iterator;

    .line 32
    .line 33
    iget-object v4, p0, Lcom/swmansion/enriched/markdown/segments/ContainerNodeView$codeBlockViews$1;->L$1:Ljava/lang/Object;

    .line 34
    .line 35
    check-cast v4, Ljava/lang/Iterable;

    .line 36
    .line 37
    goto :goto_0

    .line 38
    :cond_1
    iget-object p1, p0, Lcom/swmansion/enriched/markdown/segments/ContainerNodeView$codeBlockViews$1;->this$0:Lcom/swmansion/enriched/markdown/segments/ContainerNodeView;

    .line 39
    .line 40
    invoke-virtual {p1}, Lcom/swmansion/enriched/markdown/segments/ContainerNodeView;->getSegmentViews()Ljava/util/List;

    .line 41
    .line 42
    .line 43
    move-result-object p1

    .line 44
    invoke-interface {p1}, Ljava/lang/Iterable;->iterator()Ljava/util/Iterator;

    .line 45
    .line 46
    .line 47
    move-result-object p1

    .line 48
    :cond_2
    :goto_0
    invoke-interface {p1}, Ljava/util/Iterator;->hasNext()Z

    .line 49
    .line 50
    .line 51
    move-result v4

    .line 52
    sget-object v5, Ln13;->a:Ln13;

    .line 53
    .line 54
    if-eqz v4, :cond_6

    .line 55
    .line 56
    invoke-interface {p1}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 57
    .line 58
    .line 59
    move-result-object v4

    .line 60
    check-cast v4, Landroid/view/View;

    .line 61
    .line 62
    instance-of v6, v4, Lcom/swmansion/enriched/markdown/segments/CodeBlockContainerView;

    .line 63
    .line 64
    sget-object v7, Lq70;->W:Lq70;

    .line 65
    .line 66
    if-eqz v6, :cond_3

    .line 67
    .line 68
    iput-object v0, p0, Lcom/swmansion/enriched/markdown/segments/ContainerNodeView$codeBlockViews$1;->L$0:Ljava/lang/Object;

    .line 69
    .line 70
    iput-object v3, p0, Lcom/swmansion/enriched/markdown/segments/ContainerNodeView$codeBlockViews$1;->L$1:Ljava/lang/Object;

    .line 71
    .line 72
    iput-object p1, p0, Lcom/swmansion/enriched/markdown/segments/ContainerNodeView$codeBlockViews$1;->L$2:Ljava/lang/Object;

    .line 73
    .line 74
    iput-object v3, p0, Lcom/swmansion/enriched/markdown/segments/ContainerNodeView$codeBlockViews$1;->L$3:Ljava/lang/Object;

    .line 75
    .line 76
    iput-object v3, p0, Lcom/swmansion/enriched/markdown/segments/ContainerNodeView$codeBlockViews$1;->L$4:Ljava/lang/Object;

    .line 77
    .line 78
    iput v1, p0, Lcom/swmansion/enriched/markdown/segments/ContainerNodeView$codeBlockViews$1;->label:I

    .line 79
    .line 80
    check-cast v0, Lvj2;

    .line 81
    .line 82
    check-cast v4, Lcom/swmansion/enriched/markdown/segments/CodeBlockContainerView;

    .line 83
    .line 84
    iput-object v4, v0, Lvj2;->X:Lcom/swmansion/enriched/markdown/segments/CodeBlockContainerView;

    .line 85
    .line 86
    const/4 p1, 0x3

    .line 87
    iput-byte p1, v0, Lvj2;->W:B

    .line 88
    .line 89
    iput-object p0, v0, Lvj2;->Z:Lq60;

    .line 90
    .line 91
    return-object v7

    .line 92
    :cond_3
    instance-of v6, v4, Lcom/swmansion/enriched/markdown/segments/ContainerNodeView;

    .line 93
    .line 94
    if-eqz v6, :cond_2

    .line 95
    .line 96
    check-cast v4, Lcom/swmansion/enriched/markdown/segments/ContainerNodeView;

    .line 97
    .line 98
    invoke-virtual {v4}, Lcom/swmansion/enriched/markdown/segments/ContainerNodeView;->codeBlockViews$com_dsh_mobile_react_native_enriched_markdown_release()Luj2;

    .line 99
    .line 100
    .line 101
    move-result-object v4

    .line 102
    iput-object v0, p0, Lcom/swmansion/enriched/markdown/segments/ContainerNodeView$codeBlockViews$1;->L$0:Ljava/lang/Object;

    .line 103
    .line 104
    iput-object v3, p0, Lcom/swmansion/enriched/markdown/segments/ContainerNodeView$codeBlockViews$1;->L$1:Ljava/lang/Object;

    .line 105
    .line 106
    iput-object p1, p0, Lcom/swmansion/enriched/markdown/segments/ContainerNodeView$codeBlockViews$1;->L$2:Ljava/lang/Object;

    .line 107
    .line 108
    iput-object v3, p0, Lcom/swmansion/enriched/markdown/segments/ContainerNodeView$codeBlockViews$1;->L$3:Ljava/lang/Object;

    .line 109
    .line 110
    iput-object v3, p0, Lcom/swmansion/enriched/markdown/segments/ContainerNodeView$codeBlockViews$1;->L$4:Ljava/lang/Object;

    .line 111
    .line 112
    iput v2, p0, Lcom/swmansion/enriched/markdown/segments/ContainerNodeView$codeBlockViews$1;->label:I

    .line 113
    .line 114
    invoke-virtual {v0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 115
    .line 116
    .line 117
    invoke-interface {v4}, Luj2;->iterator()Ljava/util/Iterator;

    .line 118
    .line 119
    .line 120
    move-result-object v4

    .line 121
    move-object v6, v0

    .line 122
    check-cast v6, Lvj2;

    .line 123
    .line 124
    invoke-interface {v4}, Ljava/util/Iterator;->hasNext()Z

    .line 125
    .line 126
    .line 127
    move-result v8

    .line 128
    if-nez v8, :cond_4

    .line 129
    .line 130
    move-object v4, v5

    .line 131
    goto :goto_1

    .line 132
    :cond_4
    iput-object v4, v6, Lvj2;->Y:Ljava/util/Iterator;

    .line 133
    .line 134
    iput-byte v2, v6, Lvj2;->W:B

    .line 135
    .line 136
    iput-object p0, v6, Lvj2;->Z:Lq60;

    .line 137
    .line 138
    move-object v4, v7

    .line 139
    :goto_1
    if-ne v4, v7, :cond_5

    .line 140
    .line 141
    move-object v5, v4

    .line 142
    :cond_5
    if-ne v5, v7, :cond_2

    .line 143
    .line 144
    return-object v7

    .line 145
    :cond_6
    return-object v5
.end method
