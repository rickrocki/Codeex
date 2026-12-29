.class public final synthetic Ldd1;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Lsy0;


# instance fields
.field public final synthetic W:B

.field public final synthetic X:J

.field public final synthetic Y:Ljava/lang/Object;


# direct methods
.method public synthetic constructor <init>(Ljava/lang/Object;JB)V
    .locals 0

    .line 1
    iput-byte p4, p0, Ldd1;->W:B

    .line 2
    .line 3
    iput-object p1, p0, Ldd1;->Y:Ljava/lang/Object;

    .line 4
    .line 5
    iput-wide p2, p0, Ldd1;->X:J

    .line 6
    .line 7
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 8
    .line 9
    .line 10
    return-void
.end method


# virtual methods
.method public final invoke()Ljava/lang/Object;
    .locals 3

    .line 1
    iget-byte v0, p0, Ldd1;->W:B

    .line 2
    .line 3
    iget-wide v1, p0, Ldd1;->X:J

    .line 4
    .line 5
    iget-object p0, p0, Ldd1;->Y:Ljava/lang/Object;

    .line 6
    .line 7
    packed-switch v0, :pswitch_data_0

    .line 8
    .line 9
    .line 10
    check-cast p0, Lcom/swmansion/worklets/networking/Networking;

    .line 11
    .line 12
    invoke-static {p0, v1, v2}, Lcom/swmansion/worklets/networking/Networking;->c(Lcom/swmansion/worklets/networking/Networking;J)Ln13;

    .line 13
    .line 14
    .line 15
    move-result-object p0

    .line 16
    return-object p0

    .line 17
    :pswitch_0
    check-cast p0, Lcom/facebook/react/fabric/mounting/MountItemDispatcher;

    .line 18
    .line 19
    invoke-static {p0, v1, v2}, Lcom/facebook/react/fabric/mounting/MountItemDispatcher;->a(Lcom/facebook/react/fabric/mounting/MountItemDispatcher;J)Ln13;

    .line 20
    .line 21
    .line 22
    move-result-object p0

    .line 23
    return-object p0

    .line 24
    :pswitch_1
    check-cast p0, Lmc2;

    .line 25
    .line 26
    iget-boolean v0, p0, Lmc2;->W:Z

    .line 27
    .line 28
    if-nez v0, :cond_0

    .line 29
    .line 30
    invoke-static {v1, v2}, Lcom/margelo/nitro/camera/utils/NativeBufferHelper;->releaseHardwareBufferPointer(J)V

    .line 31
    .line 32
    .line 33
    const/4 v0, 0x1

    .line 34
    iput-boolean v0, p0, Lmc2;->W:Z

    .line 35
    .line 36
    sget-object p0, Ln13;->a:Ln13;

    .line 37
    .line 38
    goto :goto_0

    .line 39
    :cond_0
    const-string p0, "Tried to release NativeBuffer twice!"

    .line 40
    .line 41
    invoke-static {p0}, Lw41;->d(Ljava/lang/String;)V

    .line 42
    .line 43
    .line 44
    const/4 p0, 0x0

    .line 45
    :goto_0
    return-object p0

    .line 46
    nop

    .line 47
    :pswitch_data_0
    .packed-switch 0x0
        :pswitch_1
        :pswitch_0
    .end packed-switch
.end method
