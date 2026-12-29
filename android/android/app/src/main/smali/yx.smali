.class public final Lyx;
.super Lht2;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Lkotlin/jvm/functions/Function2;


# instance fields
.field public W:B

.field public final synthetic X:Ljava/util/List;

.field public final synthetic Y:Z

.field public final synthetic Z:Luy;


# direct methods
.method public constructor <init>(Ljava/util/List;Lq60;ZLuy;)V
    .locals 0

    .line 1
    iput-object p1, p0, Lyx;->X:Ljava/util/List;

    .line 2
    .line 3
    iput-boolean p3, p0, Lyx;->Y:Z

    .line 4
    .line 5
    iput-object p4, p0, Lyx;->Z:Luy;

    .line 6
    .line 7
    const/4 p1, 0x2

    .line 8
    invoke-direct {p0, p1, p2}, Lht2;-><init>(ILq60;)V

    .line 9
    .line 10
    .line 11
    return-void
.end method


# virtual methods
.method public final create(Ljava/lang/Object;Lq60;)Lq60;
    .locals 2

    .line 1
    new-instance p1, Lyx;

    .line 2
    .line 3
    iget-boolean v0, p0, Lyx;->Y:Z

    .line 4
    .line 5
    iget-object v1, p0, Lyx;->Z:Luy;

    .line 6
    .line 7
    iget-object p0, p0, Lyx;->X:Ljava/util/List;

    .line 8
    .line 9
    invoke-direct {p1, p0, p2, v0, v1}, Lyx;-><init>(Ljava/util/List;Lq60;ZLuy;)V

    .line 10
    .line 11
    .line 12
    return-object p1
.end method

.method public final invoke(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;
    .locals 0

    .line 1
    check-cast p1, Lp70;

    .line 2
    .line 3
    check-cast p2, Lq60;

    .line 4
    .line 5
    invoke-virtual {p0, p1, p2}, Lyx;->create(Ljava/lang/Object;Lq60;)Lq60;

    .line 6
    .line 7
    .line 8
    move-result-object p0

    .line 9
    check-cast p0, Lyx;

    .line 10
    .line 11
    sget-object p1, Ln13;->a:Ln13;

    .line 12
    .line 13
    invoke-virtual {p0, p1}, Lyx;->invokeSuspend(Ljava/lang/Object;)Ljava/lang/Object;

    .line 14
    .line 15
    .line 16
    move-result-object p0

    .line 17
    return-object p0
.end method

.method public final invokeSuspend(Ljava/lang/Object;)Ljava/lang/Object;
    .locals 5

    .line 1
    iget-byte v0, p0, Lyx;->W:B

    .line 2
    .line 3
    const/4 v1, 0x2

    .line 4
    const/4 v2, 0x1

    .line 5
    const-string v3, "CXCP"

    .line 6
    .line 7
    sget-object v4, Lq70;->W:Lq70;

    .line 8
    .line 9
    if-eqz v0, :cond_2

    .line 10
    .line 11
    if-eq v0, v2, :cond_1

    .line 12
    .line 13
    if-ne v0, v1, :cond_0

    .line 14
    .line 15
    invoke-static {p1}, Lpw3;->c(Ljava/lang/Object;)V

    .line 16
    .line 17
    .line 18
    goto :goto_1

    .line 19
    :cond_0
    const-string p0, "call to \'resume\' before \'invoke\' with coroutine"

    .line 20
    .line 21
    invoke-static {p0}, Lyt2;->d(Ljava/lang/String;)V

    .line 22
    .line 23
    .line 24
    const/4 p0, 0x0

    .line 25
    return-object p0

    .line 26
    :cond_1
    invoke-static {p1}, Lpw3;->c(Ljava/lang/Object;)V

    .line 27
    .line 28
    .line 29
    goto :goto_0

    .line 30
    :cond_2
    invoke-static {p1}, Lpw3;->c(Ljava/lang/Object;)V

    .line 31
    .line 32
    .line 33
    invoke-static {v3}, Lzi3;->f(Ljava/lang/String;)Z

    .line 34
    .line 35
    .line 36
    move-result p1

    .line 37
    if-eqz p1, :cond_3

    .line 38
    .line 39
    const-string p1, "CapturePipeline#List<PipelineTask>.invoke: Waiting for POST_CAPTURE signal"

    .line 40
    .line 41
    invoke-static {v3, p1}, Landroid/util/Log;->d(Ljava/lang/String;Ljava/lang/String;)I

    .line 42
    .line 43
    .line 44
    :cond_3
    iput-byte v2, p0, Lyx;->W:B

    .line 45
    .line 46
    iget-object p1, p0, Lyx;->X:Ljava/util/List;

    .line 47
    .line 48
    invoke-static {p1, p0}, Llv3;->h(Ljava/util/Collection;Lq60;)Ljava/lang/Object;

    .line 49
    .line 50
    .line 51
    move-result-object p1

    .line 52
    if-eq p1, v4, :cond_6

    .line 53
    .line 54
    :goto_0
    invoke-static {v3}, Lzi3;->f(Ljava/lang/String;)Z

    .line 55
    .line 56
    .line 57
    move-result p1

    .line 58
    if-eqz p1, :cond_4

    .line 59
    .line 60
    const-string p1, "CapturePipeline#List<PipelineTask>.invoke: Waiting for POST_CAPTURE signal done"

    .line 61
    .line 62
    invoke-static {v3, p1}, Landroid/util/Log;->d(Ljava/lang/String;Ljava/lang/String;)I

    .line 63
    .line 64
    .line 65
    :cond_4
    iget-boolean p1, p0, Lyx;->Y:Z

    .line 66
    .line 67
    if-eqz p1, :cond_8

    .line 68
    .line 69
    invoke-static {v3}, Lzi3;->f(Ljava/lang/String;)Z

    .line 70
    .line 71
    .line 72
    move-result p1

    .line 73
    if-eqz p1, :cond_5

    .line 74
    .line 75
    const-string p1, "CapturePipeline#defaultNoFlashCapture: Unlocking 3A"

    .line 76
    .line 77
    invoke-static {v3, p1}, Landroid/util/Log;->d(Ljava/lang/String;Ljava/lang/String;)I

    .line 78
    .line 79
    .line 80
    :cond_5
    iput-byte v1, p0, Lyx;->W:B

    .line 81
    .line 82
    iget-object p1, p0, Lyx;->Z:Luy;

    .line 83
    .line 84
    const-wide/32 v0, 0x3b9aca00

    .line 85
    .line 86
    .line 87
    invoke-virtual {p1, v0, v1, p0}, Luy;->q(JLs60;)Ljava/lang/Object;

    .line 88
    .line 89
    .line 90
    move-result-object p0

    .line 91
    if-ne p0, v4, :cond_7

    .line 92
    .line 93
    :cond_6
    return-object v4

    .line 94
    :cond_7
    :goto_1
    invoke-static {v3}, Lzi3;->f(Ljava/lang/String;)Z

    .line 95
    .line 96
    .line 97
    move-result p0

    .line 98
    if-eqz p0, :cond_8

    .line 99
    .line 100
    const-string p0, "CapturePipeline#defaultNoFlashCapture: Unlocking 3A done"

    .line 101
    .line 102
    invoke-static {v3, p0}, Landroid/util/Log;->d(Ljava/lang/String;Ljava/lang/String;)I

    .line 103
    .line 104
    .line 105
    :cond_8
    sget-object p0, Ln13;->a:Ln13;

    .line 106
    .line 107
    return-object p0
.end method
