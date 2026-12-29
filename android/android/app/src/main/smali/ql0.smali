.class public final synthetic Lql0;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Ljava/lang/Runnable;


# instance fields
.field public final synthetic W:B

.field public final synthetic X:Ljava/lang/Object;

.field public final synthetic Y:Z

.field public final synthetic Z:Ljava/lang/Object;

.field public final synthetic a0:Ljava/lang/Object;


# direct methods
.method public synthetic constructor <init>(Lbm0;ILjava/lang/String;Ljava/lang/Throwable;)V
    .locals 1

    .line 1
    const/4 v0, 0x0

    .line 2
    iput-byte v0, p0, Lql0;->W:B

    .line 3
    .line 4
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 5
    .line 6
    .line 7
    iput-object p1, p0, Lql0;->Z:Ljava/lang/Object;

    .line 8
    .line 9
    iput-boolean p2, p0, Lql0;->Y:Z

    .line 10
    .line 11
    iput-object p3, p0, Lql0;->X:Ljava/lang/Object;

    .line 12
    .line 13
    iput-object p4, p0, Lql0;->a0:Ljava/lang/Object;

    .line 14
    .line 15
    return-void
.end method

.method public synthetic constructor <init>(Ldc2;Lct2;Ljx2;Z)V
    .locals 1

    .line 16
    const/4 v0, 0x3

    iput-byte v0, p0, Lql0;->W:B

    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    iput-object p1, p0, Lql0;->Z:Ljava/lang/Object;

    iput-object p2, p0, Lql0;->X:Ljava/lang/Object;

    iput-object p3, p0, Lql0;->a0:Ljava/lang/Object;

    iput-boolean p4, p0, Lql0;->Y:Z

    return-void
.end method

.method public synthetic constructor <init>(Ljava/lang/String;Ljava/lang/Object;ZLcom/facebook/react/bridge/Promise;B)V
    .locals 0

    .line 17
    iput-byte p5, p0, Lql0;->W:B

    iput-object p1, p0, Lql0;->X:Ljava/lang/Object;

    iput-object p2, p0, Lql0;->Z:Ljava/lang/Object;

    iput-boolean p3, p0, Lql0;->Y:Z

    iput-object p4, p0, Lql0;->a0:Ljava/lang/Object;

    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    return-void
.end method


# virtual methods
.method public final run()V
    .locals 4

    .line 1
    iget-byte v0, p0, Lql0;->W:B

    .line 2
    .line 3
    iget-boolean v1, p0, Lql0;->Y:Z

    .line 4
    .line 5
    iget-object v2, p0, Lql0;->a0:Ljava/lang/Object;

    .line 6
    .line 7
    iget-object v3, p0, Lql0;->X:Ljava/lang/Object;

    .line 8
    .line 9
    iget-object p0, p0, Lql0;->Z:Ljava/lang/Object;

    .line 10
    .line 11
    packed-switch v0, :pswitch_data_0

    .line 12
    .line 13
    .line 14
    check-cast p0, Ldc2;

    .line 15
    .line 16
    check-cast v3, Lct2;

    .line 17
    .line 18
    check-cast v2, Ljx2;

    .line 19
    .line 20
    iget-object v0, p0, Ldc2;->C:Lct2;

    .line 21
    .line 22
    if-eqz v0, :cond_0

    .line 23
    .line 24
    iget-object v0, v0, Lct2;->h:Lfn;

    .line 25
    .line 26
    iget-object v0, v0, Lfn;->X:Len;

    .line 27
    .line 28
    invoke-virtual {v0}, Ln0;->isDone()Z

    .line 29
    .line 30
    .line 31
    move-result v0

    .line 32
    if-nez v0, :cond_0

    .line 33
    .line 34
    iget-object v0, p0, Ldc2;->C:Lct2;

    .line 35
    .line 36
    invoke-virtual {v0}, Lct2;->c()Z

    .line 37
    .line 38
    .line 39
    :cond_0
    iput-boolean v1, p0, Ldc2;->o0:Z

    .line 40
    .line 41
    iput-object v3, p0, Ldc2;->C:Lct2;

    .line 42
    .line 43
    iput-object v2, p0, Ldc2;->D:Ljx2;

    .line 44
    .line 45
    const/4 v0, 0x1

    .line 46
    invoke-virtual {p0, v3, v2, v0}, Ldc2;->k(Lct2;Ljx2;Z)V

    .line 47
    .line 48
    .line 49
    return-void

    .line 50
    :pswitch_0
    check-cast v3, Ljava/lang/String;

    .line 51
    .line 52
    check-cast p0, Ljava/lang/String;

    .line 53
    .line 54
    check-cast v2, Lcom/facebook/react/bridge/Promise;

    .line 55
    .line 56
    invoke-static {v3, p0, v1, v2}, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilImpl;->o(Ljava/lang/String;Ljava/lang/String;ZLcom/facebook/react/bridge/Promise;)V

    .line 57
    .line 58
    .line 59
    return-void

    .line 60
    :pswitch_1
    check-cast v3, Ljava/lang/String;

    .line 61
    .line 62
    check-cast p0, Lcom/facebook/react/bridge/ReadableArray;

    .line 63
    .line 64
    check-cast v2, Lcom/facebook/react/bridge/Promise;

    .line 65
    .line 66
    invoke-static {v3, p0, v1, v2}, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilImpl;->a(Ljava/lang/String;Lcom/facebook/react/bridge/ReadableArray;ZLcom/facebook/react/bridge/Promise;)V

    .line 67
    .line 68
    .line 69
    return-void

    .line 70
    :pswitch_2
    check-cast p0, Lbm0;

    .line 71
    .line 72
    check-cast v3, Ljava/lang/String;

    .line 73
    .line 74
    check-cast v2, Ljava/lang/Throwable;

    .line 75
    .line 76
    invoke-virtual {p0, v3, v1, v2}, Lbm0;->e(Ljava/lang/String;ILjava/lang/Throwable;)V

    .line 77
    .line 78
    .line 79
    return-void

    .line 80
    nop

    .line 81
    :pswitch_data_0
    .packed-switch 0x0
        :pswitch_2
        :pswitch_1
        :pswitch_0
    .end packed-switch
.end method
