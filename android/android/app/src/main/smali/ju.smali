.class public final synthetic Lju;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Ljava/lang/Runnable;


# instance fields
.field public final synthetic W:B

.field public final synthetic X:Lqu;

.field public final synthetic Y:Ljava/util/List;

.field public final synthetic Z:I


# direct methods
.method public synthetic constructor <init>(Lqu;Ljava/util/List;IB)V
    .locals 0

    .line 1
    iput-byte p4, p0, Lju;->W:B

    .line 2
    .line 3
    iput-object p1, p0, Lju;->X:Lqu;

    .line 4
    .line 5
    iput-object p2, p0, Lju;->Y:Ljava/util/List;

    .line 6
    .line 7
    iput p3, p0, Lju;->Z:I

    .line 8
    .line 9
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 10
    .line 11
    .line 12
    return-void
.end method


# virtual methods
.method public final run()V
    .locals 5

    .line 1
    iget-byte v0, p0, Lju;->W:B

    .line 2
    .line 3
    packed-switch v0, :pswitch_data_0

    .line 4
    .line 5
    .line 6
    iget-object v0, p0, Lju;->X:Lqu;

    .line 7
    .line 8
    iget-object v1, p0, Lju;->Y:Ljava/util/List;

    .line 9
    .line 10
    iget p0, p0, Lju;->Z:I

    .line 11
    .line 12
    iget-object v2, v0, Lqu;->a:Ljava/util/concurrent/Executor;

    .line 13
    .line 14
    new-instance v3, Lju;

    .line 15
    .line 16
    const/4 v4, 0x0

    .line 17
    invoke-direct {v3, v0, v1, p0, v4}, Lju;-><init>(Lqu;Ljava/util/List;IB)V

    .line 18
    .line 19
    .line 20
    invoke-interface {v2, v3}, Ljava/util/concurrent/Executor;->execute(Ljava/lang/Runnable;)V

    .line 21
    .line 22
    .line 23
    return-void

    .line 24
    :pswitch_0
    iget-object v0, p0, Lju;->X:Lqu;

    .line 25
    .line 26
    iget-object v1, p0, Lju;->Y:Ljava/util/List;

    .line 27
    .line 28
    iget p0, p0, Lju;->Z:I

    .line 29
    .line 30
    iget-object v2, v0, Lqu;->l:Ljava/util/concurrent/atomic/AtomicBoolean;

    .line 31
    .line 32
    invoke-virtual {v2}, Ljava/util/concurrent/atomic/AtomicBoolean;->get()Z

    .line 33
    .line 34
    .line 35
    move-result v2

    .line 36
    if-eqz v2, :cond_1

    .line 37
    .line 38
    iget-object v2, v0, Lqu;->k:Ljava/util/List;

    .line 39
    .line 40
    invoke-virtual {v2, v1}, Ljava/lang/Object;->equals(Ljava/lang/Object;)Z

    .line 41
    .line 42
    .line 43
    move-result v2

    .line 44
    if-eqz v2, :cond_1

    .line 45
    .line 46
    new-instance v2, Ljava/lang/StringBuilder;

    .line 47
    .line 48
    const-string v3, "Triggering refresh. Attempts left: "

    .line 49
    .line 50
    invoke-direct {v2, v3}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 51
    .line 52
    .line 53
    invoke-virtual {v2, p0}, Ljava/lang/StringBuilder;->append(I)Ljava/lang/StringBuilder;

    .line 54
    .line 55
    .line 56
    invoke-virtual {v2}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 57
    .line 58
    .line 59
    move-result-object v2

    .line 60
    const-string v3, "CameraPresencePrvdr"

    .line 61
    .line 62
    invoke-static {v3, v2}, Lzi3;->a(Ljava/lang/String;Ljava/lang/String;)V

    .line 63
    .line 64
    .line 65
    iget-object v2, v0, Lqu;->h:Lxz2;

    .line 66
    .line 67
    if-eqz v2, :cond_0

    .line 68
    .line 69
    invoke-virtual {v2}, Lxz2;->p()Lom1;

    .line 70
    .line 71
    .line 72
    :cond_0
    add-int/lit8 p0, p0, -0x1

    .line 73
    .line 74
    invoke-virtual {v0, p0, v1}, Lqu;->d(ILjava/util/List;)V

    .line 75
    .line 76
    .line 77
    :cond_1
    return-void

    .line 78
    nop

    .line 79
    :pswitch_data_0
    .packed-switch 0x0
        :pswitch_0
    .end packed-switch
.end method
