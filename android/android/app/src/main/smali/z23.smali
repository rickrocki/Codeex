.class public final Lz23;
.super Lht2;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Lkotlin/jvm/functions/Function1;


# instance fields
.field public W:B

.field public X:Z

.field public final synthetic Y:Le33;

.field public final synthetic Z:B


# direct methods
.method public constructor <init>(Le33;ILq60;)V
    .locals 0

    .line 1
    iput-object p1, p0, Lz23;->Y:Le33;

    .line 2
    .line 3
    iput-byte p2, p0, Lz23;->Z:B

    .line 4
    .line 5
    const/4 p1, 0x1

    .line 6
    invoke-direct {p0, p1, p3}, Lht2;-><init>(ILq60;)V

    .line 7
    .line 8
    .line 9
    return-void
.end method


# virtual methods
.method public final create(Lq60;)Lq60;
    .locals 2

    .line 1
    new-instance v0, Lz23;

    .line 2
    .line 3
    iget-object v1, p0, Lz23;->Y:Le33;

    .line 4
    .line 5
    iget-byte p0, p0, Lz23;->Z:B

    .line 6
    .line 7
    invoke-direct {v0, v1, p0, p1}, Lz23;-><init>(Le33;ILq60;)V

    .line 8
    .line 9
    .line 10
    return-object v0
.end method

.method public final invoke(Ljava/lang/Object;)Ljava/lang/Object;
    .locals 0

    .line 1
    check-cast p1, Lq60;

    .line 2
    .line 3
    invoke-virtual {p0, p1}, Lz23;->create(Lq60;)Lq60;

    .line 4
    .line 5
    .line 6
    move-result-object p0

    .line 7
    check-cast p0, Lz23;

    .line 8
    .line 9
    sget-object p1, Ln13;->a:Ln13;

    .line 10
    .line 11
    invoke-virtual {p0, p1}, Lz23;->invokeSuspend(Ljava/lang/Object;)Ljava/lang/Object;

    .line 12
    .line 13
    .line 14
    move-result-object p0

    .line 15
    return-object p0
.end method

.method public final invokeSuspend(Ljava/lang/Object;)Ljava/lang/Object;
    .locals 12

    .line 1
    iget-boolean v0, p0, Lz23;->X:Z

    .line 2
    .line 3
    const/4 v1, 0x1

    .line 4
    const/4 v2, 0x0

    .line 5
    const-string v3, "CXCP"

    .line 6
    .line 7
    if-eqz v0, :cond_1

    .line 8
    .line 9
    if-ne v0, v1, :cond_0

    .line 10
    .line 11
    iget-byte p0, p0, Lz23;->W:B

    .line 12
    .line 13
    :try_start_0
    invoke-static {p1}, Lpw3;->c(Ljava/lang/Object;)V
    :try_end_0
    .catch Ljava/util/concurrent/CancellationException; {:try_start_0 .. :try_end_0} :catch_0

    .line 14
    .line 15
    .line 16
    goto :goto_0

    .line 17
    :cond_0
    const-string p0, "call to \'resume\' before \'invoke\' with coroutine"

    .line 18
    .line 19
    invoke-static {p0}, Lyt2;->d(Ljava/lang/String;)V

    .line 20
    .line 21
    .line 22
    return-object v2

    .line 23
    :cond_1
    invoke-static {p1}, Lpw3;->c(Ljava/lang/Object;)V

    .line 24
    .line 25
    .line 26
    invoke-static {v3}, Lzi3;->f(Ljava/lang/String;)Z

    .line 27
    .line 28
    .line 29
    move-result p1

    .line 30
    if-eqz p1, :cond_2

    .line 31
    .line 32
    const-string p1, "UseCaseCameraRequestControlImpl#setTorchOffAsync"

    .line 33
    .line 34
    invoke-static {v3, p1}, Landroid/util/Log;->d(Ljava/lang/String;Ljava/lang/String;)I

    .line 35
    .line 36
    .line 37
    :cond_2
    iget-object p1, p0, Lz23;->Y:Le33;

    .line 38
    .line 39
    iget-byte v0, p0, Lz23;->Z:B

    .line 40
    .line 41
    :try_start_1
    iget-object p1, p1, Le33;->c:Lo23;

    .line 42
    .line 43
    invoke-virtual {p1}, Lo23;->a()Lrs;

    .line 44
    .line 45
    .line 46
    move-result-object p1

    .line 47
    iput-byte v0, p0, Lz23;->W:B

    .line 48
    .line 49
    iput-boolean v1, p0, Lz23;->X:Z

    .line 50
    .line 51
    invoke-virtual {p1, p0}, Lrs;->e(Lq60;)Ljava/lang/Object;

    .line 52
    .line 53
    .line 54
    move-result-object p1
    :try_end_1
    .catch Ljava/util/concurrent/CancellationException; {:try_start_1 .. :try_end_1} :catch_0

    .line 55
    sget-object p0, Lq70;->W:Lq70;

    .line 56
    .line 57
    if-ne p1, p0, :cond_3

    .line 58
    .line 59
    return-object p0

    .line 60
    :cond_3
    move p0, v0

    .line 61
    :goto_0
    :try_start_2
    check-cast p1, Ljava/lang/AutoCloseable;
    :try_end_2
    .catch Ljava/util/concurrent/CancellationException; {:try_start_2 .. :try_end_2} :catch_0

    .line 62
    .line 63
    :try_start_3
    move-object v0, p1

    .line 64
    check-cast v0, Lus;

    .line 65
    .line 66
    new-instance v5, Lb4;

    .line 67
    .line 68
    invoke-direct {v5, p0}, Lb4;-><init>(I)V

    .line 69
    .line 70
    .line 71
    iget-object p0, v0, Lus;->W:Lku1;

    .line 72
    .line 73
    invoke-virtual {p0}, Lku1;->a()Z

    .line 74
    .line 75
    .line 76
    move-result p0

    .line 77
    if-nez p0, :cond_4

    .line 78
    .line 79
    iget-object v4, v0, Lus;->Y:Lv60;

    .line 80
    .line 81
    invoke-virtual {v4}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 82
    .line 83
    .line 84
    new-instance v8, Lbt0;

    .line 85
    .line 86
    const/4 p0, 0x0

    .line 87
    invoke-direct {v8, p0}, Lbt0;-><init>(I)V

    .line 88
    .line 89
    .line 90
    const/4 v7, 0x0

    .line 91
    const/4 v6, 0x0

    .line 92
    const/4 v11, 0x0

    .line 93
    const/4 v10, 0x0

    .line 94
    const/4 v9, 0x0

    .line 95
    invoke-virtual/range {v4 .. v11}, Lv60;->b(Lb4;Lc4;Ljg;Lbt0;Ljava/util/List;Ljava/util/List;Ljava/util/List;)Lp30;

    .line 96
    .line 97
    .line 98
    move-result-object p0

    .line 99
    goto :goto_1

    .line 100
    :cond_4
    const-string p0, "Cannot call setTorchOff on "

    .line 101
    .line 102
    const-string v1, " after close."

    .line 103
    .line 104
    invoke-static {v0, v1, p0}, Lp42;->d(Ljava/lang/Object;Ljava/lang/Object;Ljava/lang/String;)V
    :try_end_3
    .catchall {:try_start_3 .. :try_end_3} :catchall_0

    .line 105
    .line 106
    .line 107
    move-object p0, v2

    .line 108
    :goto_1
    :try_start_4
    invoke-static {p1, v2}, Ljv3;->b(Ljava/lang/AutoCloseable;Ljava/lang/Throwable;)V
    :try_end_4
    .catch Ljava/util/concurrent/CancellationException; {:try_start_4 .. :try_end_4} :catch_0

    .line 109
    .line 110
    .line 111
    return-object p0

    .line 112
    :catchall_0
    move-exception v0

    .line 113
    move-object p0, v0

    .line 114
    :try_start_5
    throw p0
    :try_end_5
    .catchall {:try_start_5 .. :try_end_5} :catchall_1

    .line 115
    :catchall_1
    move-exception v0

    .line 116
    :try_start_6
    invoke-static {p1, p0}, Ljv3;->b(Ljava/lang/AutoCloseable;Ljava/lang/Throwable;)V

    .line 117
    .line 118
    .line 119
    throw v0
    :try_end_6
    .catch Ljava/util/concurrent/CancellationException; {:try_start_6 .. :try_end_6} :catch_0

    .line 120
    :catch_0
    move-exception v0

    .line 121
    move-object p0, v0

    .line 122
    invoke-static {v3}, Lzi3;->f(Ljava/lang/String;)Z

    .line 123
    .line 124
    .line 125
    move-result p1

    .line 126
    if-eqz p1, :cond_5

    .line 127
    .line 128
    const-string p1, "Cannot acquire the CameraGraph.Session"

    .line 129
    .line 130
    invoke-static {v3, p1, p0}, Landroid/util/Log;->d(Ljava/lang/String;Ljava/lang/String;Ljava/lang/Throwable;)I

    .line 131
    .line 132
    .line 133
    :cond_5
    sget-object p0, Le33;->l:Lp30;

    .line 134
    .line 135
    return-object p0
.end method
