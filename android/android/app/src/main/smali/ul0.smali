.class public final synthetic Lul0;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Ljava/lang/Runnable;


# instance fields
.field public final synthetic W:B

.field public final synthetic X:Lwl0;

.field public final synthetic Y:Lcn;


# direct methods
.method public synthetic constructor <init>(Lwl0;Lcn;B)V
    .locals 0

    .line 1
    iput-byte p3, p0, Lul0;->W:B

    .line 2
    .line 3
    iput-object p1, p0, Lul0;->X:Lwl0;

    .line 4
    .line 5
    iput-object p2, p0, Lul0;->Y:Lcn;

    .line 6
    .line 7
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 8
    .line 9
    .line 10
    return-void
.end method


# virtual methods
.method public final run()V
    .locals 6

    .line 1
    iget-byte v0, p0, Lul0;->W:B

    .line 2
    .line 3
    iget-object v1, p0, Lul0;->Y:Lcn;

    .line 4
    .line 5
    iget-object p0, p0, Lul0;->X:Lwl0;

    .line 6
    .line 7
    packed-switch v0, :pswitch_data_0

    .line 8
    .line 9
    .line 10
    iget-object v0, p0, Lwl0;->Z:Lbm0;

    .line 11
    .line 12
    iget-object v2, p0, Lwl0;->X:Lzk;

    .line 13
    .line 14
    sget-object v3, Lzk;->W:Lzk;

    .line 15
    .line 16
    if-ne v2, v3, :cond_0

    .line 17
    .line 18
    invoke-virtual {v0}, Lbm0;->a()Lom1;

    .line 19
    .line 20
    .line 21
    move-result-object v2

    .line 22
    invoke-static {}, Lif0;->a()Lif0;

    .line 23
    .line 24
    .line 25
    move-result-object v3

    .line 26
    const/4 v4, 0x1

    .line 27
    invoke-static {v4, v2, v1, v3}, Lxf2;->g(ZLom1;Lcn;Lif0;)V

    .line 28
    .line 29
    .line 30
    new-instance v3, Lvl0;

    .line 31
    .line 32
    const/4 v5, 0x0

    .line 33
    invoke-direct {v3, p0, v2, v5}, Lvl0;-><init>(Lwl0;Lom1;B)V

    .line 34
    .line 35
    .line 36
    invoke-static {}, Lif0;->a()Lif0;

    .line 37
    .line 38
    .line 39
    move-result-object v5

    .line 40
    invoke-virtual {v1, v3, v5}, Lcn;->a(Ljava/lang/Runnable;Ljava/util/concurrent/Executor;)V

    .line 41
    .line 42
    .line 43
    iget-object v1, p0, Lwl0;->Y:Ljava/util/ArrayList;

    .line 44
    .line 45
    invoke-virtual {v1, v2}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z

    .line 46
    .line 47
    .line 48
    new-instance v1, Lvl0;

    .line 49
    .line 50
    invoke-direct {v1, p0, v2, v4}, Lvl0;-><init>(Lwl0;Lom1;B)V

    .line 51
    .line 52
    .line 53
    iget-object p0, v0, Lbm0;->h:Lzj2;

    .line 54
    .line 55
    invoke-interface {v2, v1, p0}, Lom1;->a(Ljava/lang/Runnable;Ljava/util/concurrent/Executor;)V

    .line 56
    .line 57
    .line 58
    goto :goto_0

    .line 59
    :cond_0
    sget-object v0, Lzk;->X:Lzk;

    .line 60
    .line 61
    if-ne v2, v0, :cond_1

    .line 62
    .line 63
    new-instance p0, Ljava/lang/IllegalStateException;

    .line 64
    .line 65
    const-string v0, "BufferProvider is not active."

    .line 66
    .line 67
    invoke-direct {p0, v0}, Ljava/lang/IllegalStateException;-><init>(Ljava/lang/String;)V

    .line 68
    .line 69
    .line 70
    invoke-virtual {v1, p0}, Lcn;->d(Ljava/lang/Throwable;)Z

    .line 71
    .line 72
    .line 73
    goto :goto_0

    .line 74
    :cond_1
    new-instance v0, Ljava/lang/IllegalStateException;

    .line 75
    .line 76
    new-instance v2, Ljava/lang/StringBuilder;

    .line 77
    .line 78
    const-string v3, "Unknown state: "

    .line 79
    .line 80
    invoke-direct {v2, v3}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 81
    .line 82
    .line 83
    iget-object p0, p0, Lwl0;->X:Lzk;

    .line 84
    .line 85
    invoke-virtual {v2, p0}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 86
    .line 87
    .line 88
    invoke-virtual {v2}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 89
    .line 90
    .line 91
    move-result-object p0

    .line 92
    invoke-direct {v0, p0}, Ljava/lang/IllegalStateException;-><init>(Ljava/lang/String;)V

    .line 93
    .line 94
    .line 95
    invoke-virtual {v1, v0}, Lcn;->d(Ljava/lang/Throwable;)Z

    .line 96
    .line 97
    .line 98
    :goto_0
    return-void

    .line 99
    :pswitch_0
    iget-object p0, p0, Lwl0;->X:Lzk;

    .line 100
    .line 101
    invoke-virtual {v1, p0}, Lcn;->b(Ljava/lang/Object;)Z

    .line 102
    .line 103
    .line 104
    return-void

    .line 105
    :pswitch_data_0
    .packed-switch 0x0
        :pswitch_0
    .end packed-switch
.end method
