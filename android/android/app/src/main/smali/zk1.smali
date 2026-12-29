.class public final synthetic Lzk1;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Lkotlin/jvm/functions/Function1;


# instance fields
.field public final synthetic W:B

.field public final synthetic X:Ljava/lang/Object;

.field public final synthetic Y:Ljava/lang/Object;

.field public final synthetic Z:Ljava/lang/Object;


# direct methods
.method public synthetic constructor <init>(Ljava/lang/Object;Ljava/lang/Object;Ljava/lang/Object;B)V
    .locals 0

    .line 1
    iput-byte p4, p0, Lzk1;->W:B

    .line 2
    .line 3
    iput-object p1, p0, Lzk1;->X:Ljava/lang/Object;

    .line 4
    .line 5
    iput-object p2, p0, Lzk1;->Y:Ljava/lang/Object;

    .line 6
    .line 7
    iput-object p3, p0, Lzk1;->Z:Ljava/lang/Object;

    .line 8
    .line 9
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 10
    .line 11
    .line 12
    return-void
.end method


# virtual methods
.method public final invoke(Ljava/lang/Object;)Ljava/lang/Object;
    .locals 3

    .line 1
    iget-byte v0, p0, Lzk1;->W:B

    .line 2
    .line 3
    iget-object v1, p0, Lzk1;->Z:Ljava/lang/Object;

    .line 4
    .line 5
    iget-object v2, p0, Lzk1;->Y:Ljava/lang/Object;

    .line 6
    .line 7
    iget-object p0, p0, Lzk1;->X:Ljava/lang/Object;

    .line 8
    .line 9
    packed-switch v0, :pswitch_data_0

    .line 10
    .line 11
    .line 12
    check-cast p0, Ljava/lang/String;

    .line 13
    .line 14
    check-cast v2, Ljava/lang/String;

    .line 15
    .line 16
    check-cast v1, Ljava/lang/String;

    .line 17
    .line 18
    check-cast p1, Landroid/content/Intent;

    .line 19
    .line 20
    invoke-static {p0, v2, v1, p1}, Lcom/dsh/mobile/TaskKeepAliveService$Companion;->l(Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;Landroid/content/Intent;)Ln13;

    .line 21
    .line 22
    .line 23
    move-result-object p0

    .line 24
    return-object p0

    .line 25
    :pswitch_0
    check-cast p0, Lpc2;

    .line 26
    .line 27
    check-cast v2, Lcom/dsh/mobile/TaskKeepAliveService;

    .line 28
    .line 29
    check-cast v1, Lcom/dsh/mobile/TaskKeepAliveService$OutboxEntry;

    .line 30
    .line 31
    check-cast p1, Ljava/net/HttpURLConnection;

    .line 32
    .line 33
    invoke-static {p0, v2, v1, p1}, Lcom/dsh/mobile/TaskKeepAliveService;->s(Lpc2;Lcom/dsh/mobile/TaskKeepAliveService;Lcom/dsh/mobile/TaskKeepAliveService$OutboxEntry;Ljava/net/HttpURLConnection;)Ln13;

    .line 34
    .line 35
    .line 36
    move-result-object p0

    .line 37
    return-object p0

    .line 38
    :pswitch_1
    check-cast p0, Lj;

    .line 39
    .line 40
    check-cast v2, Lpe;

    .line 41
    .line 42
    check-cast v1, Ld30;

    .line 43
    .line 44
    check-cast p1, Ljava/lang/Throwable;

    .line 45
    .line 46
    invoke-virtual {p0, p1}, Lj;->invoke(Ljava/lang/Object;)Ljava/lang/Object;

    .line 47
    .line 48
    .line 49
    iget-object p0, v2, Lpe;->Y:Ljava/lang/Object;

    .line 50
    .line 51
    check-cast p0, Lkl;

    .line 52
    .line 53
    const/4 v0, 0x0

    .line 54
    invoke-virtual {p0, v0, p1}, Lkl;->c(ZLjava/lang/Throwable;)Z

    .line 55
    .line 56
    .line 57
    :goto_0
    invoke-virtual {p0}, Lkl;->D()Ljava/lang/Object;

    .line 58
    .line 59
    .line 60
    move-result-object v0

    .line 61
    instance-of v2, v0, Lj00;

    .line 62
    .line 63
    if-eqz v2, :cond_0

    .line 64
    .line 65
    const/4 v0, 0x0

    .line 66
    :cond_0
    if-eqz v0, :cond_1

    .line 67
    .line 68
    invoke-virtual {v1, v0, p1}, Ld30;->invoke(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;

    .line 69
    .line 70
    .line 71
    goto :goto_0

    .line 72
    :cond_1
    sget-object p0, Ln13;->a:Ln13;

    .line 73
    .line 74
    return-object p0

    .line 75
    :pswitch_2
    check-cast p0, Ljava/lang/String;

    .line 76
    .line 77
    check-cast v2, Ljava/lang/String;

    .line 78
    .line 79
    check-cast v1, Lcom/facebook/react/bridge/NativeArray;

    .line 80
    .line 81
    check-cast p1, Lcom/facebook/react/runtime/ReactInstance;

    .line 82
    .line 83
    invoke-static {p0, v2, v1, p1}, Lcom/facebook/react/runtime/ReactHostImpl;->e(Ljava/lang/String;Ljava/lang/String;Lcom/facebook/react/bridge/NativeArray;Lcom/facebook/react/runtime/ReactInstance;)Ln13;

    .line 84
    .line 85
    .line 86
    move-result-object p0

    .line 87
    return-object p0

    .line 88
    :pswitch_3
    check-cast p0, Lcl1;

    .line 89
    .line 90
    check-cast v2, Lsw;

    .line 91
    .line 92
    check-cast v1, Landroid/content/ContextWrapper;

    .line 93
    .line 94
    check-cast p1, Ljava/lang/Void;

    .line 95
    .line 96
    invoke-static {v1}, Lp60;->a(Landroid/content/Context;)Landroid/content/Context;

    .line 97
    .line 98
    .line 99
    move-result-object v0

    .line 100
    invoke-virtual {p0, v2, v0}, Lcl1;->k(Lsw;Landroid/content/Context;)V

    .line 101
    .line 102
    .line 103
    return-object p1

    .line 104
    nop

    .line 105
    :pswitch_data_0
    .packed-switch 0x0
        :pswitch_3
        :pswitch_2
        :pswitch_1
        :pswitch_0
    .end packed-switch
.end method
