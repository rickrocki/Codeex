.class public final Les0;
.super Lht2;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Lkotlin/jvm/functions/Function1;


# instance fields
.field public W:Ljava/io/FileOutputStream;

.field public X:Ljava/io/FileOutputStream;

.field public Y:Z

.field public final synthetic Z:Lfs0;

.field public final synthetic a0:Ljava/lang/Object;


# direct methods
.method public constructor <init>(Lfs0;Ljava/lang/Object;Lq60;)V
    .locals 0

    .line 1
    iput-object p1, p0, Les0;->Z:Lfs0;

    .line 2
    .line 3
    iput-object p2, p0, Les0;->a0:Ljava/lang/Object;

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
    new-instance v0, Les0;

    .line 2
    .line 3
    iget-object v1, p0, Les0;->Z:Lfs0;

    .line 4
    .line 5
    iget-object p0, p0, Les0;->a0:Ljava/lang/Object;

    .line 6
    .line 7
    invoke-direct {v0, v1, p0, p1}, Les0;-><init>(Lfs0;Ljava/lang/Object;Lq60;)V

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
    invoke-virtual {p0, p1}, Les0;->create(Lq60;)Lq60;

    .line 4
    .line 5
    .line 6
    move-result-object p0

    .line 7
    check-cast p0, Les0;

    .line 8
    .line 9
    sget-object p1, Ln13;->a:Ln13;

    .line 10
    .line 11
    invoke-virtual {p0, p1}, Les0;->invokeSuspend(Ljava/lang/Object;)Ljava/lang/Object;

    .line 12
    .line 13
    .line 14
    move-result-object p0

    .line 15
    return-object p0
.end method

.method public final invokeSuspend(Ljava/lang/Object;)Ljava/lang/Object;
    .locals 6

    .line 1
    iget-object v0, p0, Les0;->Z:Lfs0;

    .line 2
    .line 3
    iget-object v0, v0, Lmr0;->a:Ljava/io/File;

    .line 4
    .line 5
    iget-boolean v1, p0, Les0;->Y:Z

    .line 6
    .line 7
    sget-object v2, Ln13;->a:Ln13;

    .line 8
    .line 9
    const/4 v3, 0x1

    .line 10
    const/4 v4, 0x0

    .line 11
    if-eqz v1, :cond_1

    .line 12
    .line 13
    if-ne v1, v3, :cond_0

    .line 14
    .line 15
    iget-object v1, p0, Les0;->X:Ljava/io/FileOutputStream;

    .line 16
    .line 17
    iget-object p0, p0, Les0;->W:Ljava/io/FileOutputStream;

    .line 18
    .line 19
    :try_start_0
    invoke-static {p1}, Lpw3;->c(Ljava/lang/Object;)V
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    .line 20
    .line 21
    .line 22
    goto :goto_0

    .line 23
    :cond_0
    const-string p0, "call to \'resume\' before \'invoke\' with coroutine"

    .line 24
    .line 25
    invoke-static {p0}, Lyt2;->d(Ljava/lang/String;)V

    .line 26
    .line 27
    .line 28
    return-object v4

    .line 29
    :cond_1
    invoke-static {p1}, Lpw3;->c(Ljava/lang/Object;)V

    .line 30
    .line 31
    .line 32
    :try_start_1
    new-instance v1, Ljava/io/FileOutputStream;

    .line 33
    .line 34
    invoke-direct {v1, v0}, Ljava/io/FileOutputStream;-><init>(Ljava/io/File;)V

    .line 35
    .line 36
    .line 37
    iget-object p1, p0, Les0;->a0:Ljava/lang/Object;
    :try_end_1
    .catch Ljava/lang/Exception; {:try_start_1 .. :try_end_1} :catch_0

    .line 38
    .line 39
    :try_start_2
    new-instance v5, Ltk;

    .line 40
    .line 41
    invoke-direct {v5, v1}, Ltk;-><init>(Ljava/io/FileOutputStream;)V

    .line 42
    .line 43
    .line 44
    iput-object v1, p0, Les0;->W:Ljava/io/FileOutputStream;

    .line 45
    .line 46
    iput-object v1, p0, Les0;->X:Ljava/io/FileOutputStream;

    .line 47
    .line 48
    iput-boolean v3, p0, Les0;->Y:Z

    .line 49
    .line 50
    invoke-static {p1, v5}, Liw1;->C(Ljava/lang/Object;Ltk;)V
    :try_end_2
    .catchall {:try_start_2 .. :try_end_2} :catchall_1

    .line 51
    .line 52
    .line 53
    sget-object p0, Lq70;->W:Lq70;

    .line 54
    .line 55
    if-ne v2, p0, :cond_2

    .line 56
    .line 57
    return-object p0

    .line 58
    :cond_2
    move-object p0, v1

    .line 59
    :goto_0
    :try_start_3
    invoke-virtual {v1}, Ljava/io/FileOutputStream;->getFD()Ljava/io/FileDescriptor;

    .line 60
    .line 61
    .line 62
    move-result-object p1

    .line 63
    invoke-virtual {p1}, Ljava/io/FileDescriptor;->sync()V
    :try_end_3
    .catchall {:try_start_3 .. :try_end_3} :catchall_0

    .line 64
    .line 65
    .line 66
    :try_start_4
    invoke-static {p0, v4}, Lfy3;->a(Ljava/io/Closeable;Ljava/lang/Throwable;)V
    :try_end_4
    .catch Ljava/lang/Exception; {:try_start_4 .. :try_end_4} :catch_0

    .line 67
    .line 68
    .line 69
    return-object v2

    .line 70
    :catchall_0
    move-exception p1

    .line 71
    goto :goto_1

    .line 72
    :catchall_1
    move-exception p1

    .line 73
    move-object p0, v1

    .line 74
    :goto_1
    :try_start_5
    throw p1
    :try_end_5
    .catchall {:try_start_5 .. :try_end_5} :catchall_2

    .line 75
    :catchall_2
    move-exception v1

    .line 76
    :try_start_6
    invoke-static {p0, p1}, Lfy3;->a(Ljava/io/Closeable;Ljava/lang/Throwable;)V

    .line 77
    .line 78
    .line 79
    throw v1
    :try_end_6
    .catch Ljava/lang/Exception; {:try_start_6 .. :try_end_6} :catch_0

    .line 80
    :catch_0
    move-exception p0

    .line 81
    instance-of p1, p0, Ljava/io/FileNotFoundException;

    .line 82
    .line 83
    if-eqz p1, :cond_3

    .line 84
    .line 85
    invoke-virtual {v0}, Ljava/io/File;->getParent()Ljava/lang/String;

    .line 86
    .line 87
    .line 88
    move-result-object p1

    .line 89
    check-cast p0, Ljava/io/FileNotFoundException;

    .line 90
    .line 91
    invoke-static {p1, p0}, Ljz3;->c(Ljava/lang/String;Ljava/io/FileNotFoundException;)Ljava/lang/Exception;

    .line 92
    .line 93
    .line 94
    move-result-object p0

    .line 95
    :cond_3
    throw p0
.end method
