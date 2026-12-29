.class public final synthetic Lu51;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Lsy0;


# instance fields
.field public final synthetic W:B

.field public final synthetic X:Lw51;


# direct methods
.method public synthetic constructor <init>(Lw51;B)V
    .locals 0

    .line 1
    iput-byte p2, p0, Lu51;->W:B

    .line 2
    .line 3
    iput-object p1, p0, Lu51;->X:Lw51;

    .line 4
    .line 5
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 6
    .line 7
    .line 8
    return-void
.end method


# virtual methods
.method public final invoke()Ljava/lang/Object;
    .locals 5

    .line 1
    iget-byte v0, p0, Lu51;->W:B

    .line 2
    .line 3
    const/4 v1, 0x0

    .line 4
    iget-object p0, p0, Lu51;->X:Lw51;

    .line 5
    .line 6
    packed-switch v0, :pswitch_data_0

    .line 7
    .line 8
    .line 9
    iget-object p0, p0, Lw51;->W:Lzs;

    .line 10
    .line 11
    invoke-interface {p0}, Lzs;->B()Ljava/util/Set;

    .line 12
    .line 13
    .line 14
    move-result-object p0

    .line 15
    invoke-virtual {p0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 16
    .line 17
    .line 18
    invoke-interface {p0}, Ljava/util/Set;->size()I

    .line 19
    .line 20
    .line 21
    move-result v0

    .line 22
    new-array v2, v0, [Lcom/margelo/nitro/camera/HybridCameraDeviceSpec;

    .line 23
    .line 24
    :goto_0
    if-ge v1, v0, :cond_0

    .line 25
    .line 26
    invoke-static {v1, p0}, Lp20;->w(ILjava/util/Set;)Ljava/lang/Object;

    .line 27
    .line 28
    .line 29
    move-result-object v3

    .line 30
    check-cast v3, Lzs;

    .line 31
    .line 32
    new-instance v4, Lx81;

    .line 33
    .line 34
    invoke-virtual {v3}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 35
    .line 36
    .line 37
    invoke-direct {v4, v3}, Lx81;-><init>(Lzs;)V

    .line 38
    .line 39
    .line 40
    aput-object v4, v2, v1

    .line 41
    .line 42
    add-int/lit8 v1, v1, 0x1

    .line 43
    .line 44
    goto :goto_0

    .line 45
    :cond_0
    return-object v2

    .line 46
    :pswitch_0
    iget-object p0, p0, Lw51;->W:Lzs;

    .line 47
    .line 48
    const/4 v0, 0x1

    .line 49
    invoke-static {v0, p0, v1}, Ldc2;->q(ILzs;I)Lc53;

    .line 50
    .line 51
    .line 52
    move-result-object p0

    .line 53
    return-object p0

    .line 54
    :pswitch_1
    iget-object p0, p0, Lw51;->W:Lzs;

    .line 55
    .line 56
    sget-object v0, Lac1;->G:Lsb1;

    .line 57
    .line 58
    new-instance v0, Ltb1;

    .line 59
    .line 60
    invoke-direct {v0, p0}, Ltb1;-><init>(Lzs;)V

    .line 61
    .line 62
    .line 63
    return-object v0

    .line 64
    :pswitch_2
    iget-object p0, p0, Lw51;->W:Lzs;

    .line 65
    .line 66
    sget-object v0, Ls42;->C:Lq42;

    .line 67
    .line 68
    new-instance v0, Lt42;

    .line 69
    .line 70
    check-cast p0, Ldt;

    .line 71
    .line 72
    invoke-direct {v0}, Ljava/lang/Object;-><init>()V

    .line 73
    .line 74
    .line 75
    invoke-interface {p0}, Ldt;->F0()Z

    .line 76
    .line 77
    .line 78
    move-result p0

    .line 79
    iput-boolean p0, v0, Lt42;->a:Z

    .line 80
    .line 81
    return-object v0

    .line 82
    nop

    .line 83
    :pswitch_data_0
    .packed-switch 0x0
        :pswitch_2
        :pswitch_1
        :pswitch_0
    .end packed-switch
.end method
