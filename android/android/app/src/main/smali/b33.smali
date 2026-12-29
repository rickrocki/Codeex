.class public final Lb33;
.super Lht2;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Lkotlin/jvm/functions/Function1;


# instance fields
.field public W:Ljava/util/List;

.field public X:Ljava/util/List;

.field public Y:Ljava/util/List;

.field public Z:Z

.field public final synthetic a0:Le33;

.field public final synthetic b0:Ljava/util/List;

.field public final synthetic c0:Ljava/util/List;

.field public final synthetic d0:Ljava/util/List;


# direct methods
.method public constructor <init>(Le33;Ljava/util/List;Ljava/util/List;Ljava/util/List;Lq60;)V
    .locals 0

    .line 1
    iput-object p1, p0, Lb33;->a0:Le33;

    .line 2
    .line 3
    iput-object p2, p0, Lb33;->b0:Ljava/util/List;

    .line 4
    .line 5
    iput-object p3, p0, Lb33;->c0:Ljava/util/List;

    .line 6
    .line 7
    iput-object p4, p0, Lb33;->d0:Ljava/util/List;

    .line 8
    .line 9
    const/4 p1, 0x1

    .line 10
    invoke-direct {p0, p1, p5}, Lht2;-><init>(ILq60;)V

    .line 11
    .line 12
    .line 13
    return-void
.end method


# virtual methods
.method public final create(Lq60;)Lq60;
    .locals 6

    .line 1
    new-instance v0, Lb33;

    .line 2
    .line 3
    iget-object v3, p0, Lb33;->c0:Ljava/util/List;

    .line 4
    .line 5
    iget-object v4, p0, Lb33;->d0:Ljava/util/List;

    .line 6
    .line 7
    iget-object v1, p0, Lb33;->a0:Le33;

    .line 8
    .line 9
    iget-object v2, p0, Lb33;->b0:Ljava/util/List;

    .line 10
    .line 11
    move-object v5, p1

    .line 12
    invoke-direct/range {v0 .. v5}, Lb33;-><init>(Le33;Ljava/util/List;Ljava/util/List;Ljava/util/List;Lq60;)V

    .line 13
    .line 14
    .line 15
    return-object v0
.end method

.method public final invoke(Ljava/lang/Object;)Ljava/lang/Object;
    .locals 0

    .line 1
    check-cast p1, Lq60;

    .line 2
    .line 3
    invoke-virtual {p0, p1}, Lb33;->create(Lq60;)Lq60;

    .line 4
    .line 5
    .line 6
    move-result-object p0

    .line 7
    check-cast p0, Lb33;

    .line 8
    .line 9
    sget-object p1, Ln13;->a:Ln13;

    .line 10
    .line 11
    invoke-virtual {p0, p1}, Lb33;->invokeSuspend(Ljava/lang/Object;)Ljava/lang/Object;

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
    iget-boolean v0, p0, Lb33;->Z:Z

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
    iget-object v0, p0, Lb33;->Y:Ljava/util/List;

    .line 12
    .line 13
    iget-object v1, p0, Lb33;->X:Ljava/util/List;

    .line 14
    .line 15
    iget-object p0, p0, Lb33;->W:Ljava/util/List;

    .line 16
    .line 17
    :try_start_0
    invoke-static {p1}, Lpw3;->c(Ljava/lang/Object;)V
    :try_end_0
    .catch Ljava/util/concurrent/CancellationException; {:try_start_0 .. :try_end_0} :catch_0

    .line 18
    .line 19
    .line 20
    goto :goto_0

    .line 21
    :cond_0
    const-string p0, "call to \'resume\' before \'invoke\' with coroutine"

    .line 22
    .line 23
    invoke-static {p0}, Lyt2;->d(Ljava/lang/String;)V

    .line 24
    .line 25
    .line 26
    return-object v2

    .line 27
    :cond_1
    invoke-static {p1}, Lpw3;->c(Ljava/lang/Object;)V

    .line 28
    .line 29
    .line 30
    invoke-static {v3}, Lzi3;->f(Ljava/lang/String;)Z

    .line 31
    .line 32
    .line 33
    move-result p1

    .line 34
    if-eqz p1, :cond_2

    .line 35
    .line 36
    const-string p1, "UseCaseCameraRequestControlImpl#update3aRegions"

    .line 37
    .line 38
    invoke-static {v3, p1}, Landroid/util/Log;->d(Ljava/lang/String;Ljava/lang/String;)I

    .line 39
    .line 40
    .line 41
    :cond_2
    iget-object p1, p0, Lb33;->a0:Le33;

    .line 42
    .line 43
    iget-object v0, p0, Lb33;->b0:Ljava/util/List;

    .line 44
    .line 45
    iget-object v4, p0, Lb33;->c0:Ljava/util/List;

    .line 46
    .line 47
    iget-object v5, p0, Lb33;->d0:Ljava/util/List;

    .line 48
    .line 49
    :try_start_1
    iget-object p1, p1, Le33;->c:Lo23;

    .line 50
    .line 51
    invoke-virtual {p1}, Lo23;->a()Lrs;

    .line 52
    .line 53
    .line 54
    move-result-object p1

    .line 55
    iput-object v0, p0, Lb33;->W:Ljava/util/List;

    .line 56
    .line 57
    iput-object v4, p0, Lb33;->X:Ljava/util/List;

    .line 58
    .line 59
    iput-object v5, p0, Lb33;->Y:Ljava/util/List;

    .line 60
    .line 61
    iput-boolean v1, p0, Lb33;->Z:Z

    .line 62
    .line 63
    invoke-virtual {p1, p0}, Lrs;->e(Lq60;)Ljava/lang/Object;

    .line 64
    .line 65
    .line 66
    move-result-object p1
    :try_end_1
    .catch Ljava/util/concurrent/CancellationException; {:try_start_1 .. :try_end_1} :catch_0

    .line 67
    sget-object p0, Lq70;->W:Lq70;

    .line 68
    .line 69
    if-ne p1, p0, :cond_3

    .line 70
    .line 71
    return-object p0

    .line 72
    :cond_3
    move-object p0, v0

    .line 73
    move-object v1, v4

    .line 74
    move-object v0, v5

    .line 75
    :goto_0
    :try_start_2
    check-cast p1, Ljava/lang/AutoCloseable;
    :try_end_2
    .catch Ljava/util/concurrent/CancellationException; {:try_start_2 .. :try_end_2} :catch_0

    .line 76
    .line 77
    :try_start_3
    move-object v4, p1

    .line 78
    check-cast v4, Lus;

    .line 79
    .line 80
    if-nez p0, :cond_4

    .line 81
    .line 82
    sget-object p0, Lks;->a:[Landroid/hardware/camera2/params/MeteringRectangle;

    .line 83
    .line 84
    invoke-static {p0}, Lbb;->c([Ljava/lang/Object;)Ljava/util/List;

    .line 85
    .line 86
    .line 87
    move-result-object p0

    .line 88
    :cond_4
    move-object v8, p0

    .line 89
    if-nez v1, :cond_5

    .line 90
    .line 91
    sget-object p0, Lks;->a:[Landroid/hardware/camera2/params/MeteringRectangle;

    .line 92
    .line 93
    invoke-static {p0}, Lbb;->c([Ljava/lang/Object;)Ljava/util/List;

    .line 94
    .line 95
    .line 96
    move-result-object v1

    .line 97
    :cond_5
    move-object v9, v1

    .line 98
    if-nez v0, :cond_6

    .line 99
    .line 100
    sget-object p0, Lks;->a:[Landroid/hardware/camera2/params/MeteringRectangle;

    .line 101
    .line 102
    invoke-static {p0}, Lbb;->c([Ljava/lang/Object;)Ljava/util/List;

    .line 103
    .line 104
    .line 105
    move-result-object v0

    .line 106
    :cond_6
    move-object v10, v0

    .line 107
    const/16 v11, 0x11f

    .line 108
    .line 109
    const/4 v5, 0x0

    .line 110
    const/4 v6, 0x0

    .line 111
    const/4 v7, 0x0

    .line 112
    invoke-static/range {v4 .. v11}, Lur;->d(Lus;Lb4;Lc4;Ljg;Ljava/util/List;Ljava/util/List;Ljava/util/List;I)Lad0;

    .line 113
    .line 114
    .line 115
    move-result-object p0
    :try_end_3
    .catchall {:try_start_3 .. :try_end_3} :catchall_0

    .line 116
    :try_start_4
    invoke-static {p1, v2}, Ljv3;->b(Ljava/lang/AutoCloseable;Ljava/lang/Throwable;)V
    :try_end_4
    .catch Ljava/util/concurrent/CancellationException; {:try_start_4 .. :try_end_4} :catch_0

    .line 117
    .line 118
    .line 119
    return-object p0

    .line 120
    :catchall_0
    move-exception v0

    .line 121
    move-object p0, v0

    .line 122
    :try_start_5
    throw p0
    :try_end_5
    .catchall {:try_start_5 .. :try_end_5} :catchall_1

    .line 123
    :catchall_1
    move-exception v0

    .line 124
    :try_start_6
    invoke-static {p1, p0}, Ljv3;->b(Ljava/lang/AutoCloseable;Ljava/lang/Throwable;)V

    .line 125
    .line 126
    .line 127
    throw v0
    :try_end_6
    .catch Ljava/util/concurrent/CancellationException; {:try_start_6 .. :try_end_6} :catch_0

    .line 128
    :catch_0
    move-exception v0

    .line 129
    move-object p0, v0

    .line 130
    invoke-static {v3}, Lzi3;->f(Ljava/lang/String;)Z

    .line 131
    .line 132
    .line 133
    move-result p1

    .line 134
    if-eqz p1, :cond_7

    .line 135
    .line 136
    const-string p1, "Cannot acquire the CameraGraph.Session"

    .line 137
    .line 138
    invoke-static {v3, p1, p0}, Landroid/util/Log;->d(Ljava/lang/String;Ljava/lang/String;Ljava/lang/Throwable;)I

    .line 139
    .line 140
    .line 141
    :cond_7
    sget-object p0, Le33;->l:Lp30;

    .line 142
    .line 143
    return-object p0
.end method
