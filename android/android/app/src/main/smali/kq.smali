.class public final synthetic Lkq;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Ljava/lang/Runnable;


# instance fields
.field public final synthetic W:B

.field public final synthetic X:I

.field public final synthetic Y:Ljava/lang/Object;

.field public final synthetic Z:Ljava/lang/Object;


# direct methods
.method public synthetic constructor <init>(Le40;ILjava/lang/Object;B)V
    .locals 0

    .line 14
    iput-byte p4, p0, Lkq;->W:B

    iput-object p1, p0, Lkq;->Y:Ljava/lang/Object;

    iput p2, p0, Lkq;->X:I

    iput-object p3, p0, Lkq;->Z:Ljava/lang/Object;

    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    return-void
.end method

.method public synthetic constructor <init>(Ljava/lang/Object;Ljava/lang/Object;IB)V
    .locals 0

    .line 15
    iput-byte p4, p0, Lkq;->W:B

    iput-object p1, p0, Lkq;->Y:Ljava/lang/Object;

    iput-object p2, p0, Lkq;->Z:Ljava/lang/Object;

    iput p3, p0, Lkq;->X:I

    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    return-void
.end method

.method public synthetic constructor <init>(Lqq;Lpq;Ltd2;I)V
    .locals 0

    .line 1
    const/4 p2, 0x0

    .line 2
    iput-byte p2, p0, Lkq;->W:B

    .line 3
    .line 4
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 5
    .line 6
    .line 7
    iput-object p1, p0, Lkq;->Y:Ljava/lang/Object;

    .line 8
    .line 9
    iput-object p3, p0, Lkq;->Z:Ljava/lang/Object;

    .line 10
    .line 11
    iput p4, p0, Lkq;->X:I

    .line 12
    .line 13
    return-void
.end method


# virtual methods
.method public final run()V
    .locals 4

    .line 1
    iget-byte v0, p0, Lkq;->W:B

    .line 2
    .line 3
    iget v1, p0, Lkq;->X:I

    .line 4
    .line 5
    iget-object v2, p0, Lkq;->Z:Ljava/lang/Object;

    .line 6
    .line 7
    iget-object p0, p0, Lkq;->Y:Ljava/lang/Object;

    .line 8
    .line 9
    packed-switch v0, :pswitch_data_0

    .line 10
    .line 11
    .line 12
    check-cast p0, Lcom/facebook/react/modules/toast/ToastModule;

    .line 13
    .line 14
    check-cast v2, Ljava/lang/String;

    .line 15
    .line 16
    invoke-static {p0, v2, v1}, Lcom/facebook/react/modules/toast/ToastModule;->a(Lcom/facebook/react/modules/toast/ToastModule;Ljava/lang/String;I)V

    .line 17
    .line 18
    .line 19
    return-void

    .line 20
    :pswitch_0
    check-cast p0, Lcom/dsh/mobile/LanDiscoveryModule;

    .line 21
    .line 22
    check-cast v2, Lcom/facebook/react/bridge/Promise;

    .line 23
    .line 24
    invoke-static {p0, v2, v1}, Lcom/dsh/mobile/LanDiscoveryModule;->a(Lcom/dsh/mobile/LanDiscoveryModule;Lcom/facebook/react/bridge/Promise;I)V

    .line 25
    .line 26
    .line 27
    return-void

    .line 28
    :pswitch_1
    check-cast p0, Lcom/facebook/react/jstasks/HeadlessJsTaskContext;

    .line 29
    .line 30
    check-cast v2, Lcom/facebook/react/jstasks/HeadlessJsTaskConfig;

    .line 31
    .line 32
    invoke-static {p0, v2, v1}, Lcom/facebook/react/jstasks/HeadlessJsTaskContext;->b(Lcom/facebook/react/jstasks/HeadlessJsTaskContext;Lcom/facebook/react/jstasks/HeadlessJsTaskConfig;I)V

    .line 33
    .line 34
    .line 35
    return-void

    .line 36
    :pswitch_2
    check-cast p0, Le40;

    .line 37
    .line 38
    check-cast v2, Landroid/content/IntentSender$SendIntentException;

    .line 39
    .line 40
    new-instance v0, Landroid/content/Intent;

    .line 41
    .line 42
    invoke-direct {v0}, Landroid/content/Intent;-><init>()V

    .line 43
    .line 44
    .line 45
    const-string v3, "androidx.activity.result.contract.action.INTENT_SENDER_REQUEST"

    .line 46
    .line 47
    invoke-virtual {v0, v3}, Landroid/content/Intent;->setAction(Ljava/lang/String;)Landroid/content/Intent;

    .line 48
    .line 49
    .line 50
    move-result-object v0

    .line 51
    const-string v3, "androidx.activity.result.contract.extra.SEND_INTENT_EXCEPTION"

    .line 52
    .line 53
    invoke-virtual {v0, v3, v2}, Landroid/content/Intent;->putExtra(Ljava/lang/String;Ljava/io/Serializable;)Landroid/content/Intent;

    .line 54
    .line 55
    .line 56
    move-result-object v0

    .line 57
    const/4 v2, 0x0

    .line 58
    invoke-virtual {p0, v1, v2, v0}, Landroidx/activity/result/ActivityResultRegistry;->a(IILandroid/content/Intent;)Z

    .line 59
    .line 60
    .line 61
    return-void

    .line 62
    :pswitch_3
    check-cast p0, Le40;

    .line 63
    .line 64
    check-cast v2, Lg3;

    .line 65
    .line 66
    iget-object v0, v2, Lg3;->a:Ljava/lang/Object;

    .line 67
    .line 68
    iget-object v2, p0, Landroidx/activity/result/ActivityResultRegistry;->a:Ljava/util/LinkedHashMap;

    .line 69
    .line 70
    invoke-static {v1}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 71
    .line 72
    .line 73
    move-result-object v1

    .line 74
    invoke-virtual {v2, v1}, Ljava/util/LinkedHashMap;->get(Ljava/lang/Object;)Ljava/lang/Object;

    .line 75
    .line 76
    .line 77
    move-result-object v1

    .line 78
    check-cast v1, Ljava/lang/String;

    .line 79
    .line 80
    if-eqz v1, :cond_2

    .line 81
    .line 82
    iget-object v2, p0, Landroidx/activity/result/ActivityResultRegistry;->e:Ljava/util/LinkedHashMap;

    .line 83
    .line 84
    invoke-virtual {v2, v1}, Ljava/util/LinkedHashMap;->get(Ljava/lang/Object;)Ljava/lang/Object;

    .line 85
    .line 86
    .line 87
    move-result-object v2

    .line 88
    check-cast v2, Lo3;

    .line 89
    .line 90
    if-eqz v2, :cond_0

    .line 91
    .line 92
    iget-object v3, v2, Lo3;->a:Landroidx/activity/result/ActivityResultCallback;

    .line 93
    .line 94
    goto :goto_0

    .line 95
    :cond_0
    const/4 v3, 0x0

    .line 96
    :goto_0
    if-nez v3, :cond_1

    .line 97
    .line 98
    iget-object v2, p0, Landroidx/activity/result/ActivityResultRegistry;->g:Landroid/os/Bundle;

    .line 99
    .line 100
    invoke-virtual {v2, v1}, Landroid/os/Bundle;->remove(Ljava/lang/String;)V

    .line 101
    .line 102
    .line 103
    iget-object p0, p0, Landroidx/activity/result/ActivityResultRegistry;->f:Ljava/util/LinkedHashMap;

    .line 104
    .line 105
    invoke-interface {p0, v1, v0}, Ljava/util/Map;->put(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;

    .line 106
    .line 107
    .line 108
    goto :goto_1

    .line 109
    :cond_1
    iget-object v2, v2, Lo3;->a:Landroidx/activity/result/ActivityResultCallback;

    .line 110
    .line 111
    invoke-virtual {v2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 112
    .line 113
    .line 114
    iget-object p0, p0, Landroidx/activity/result/ActivityResultRegistry;->d:Ljava/util/ArrayList;

    .line 115
    .line 116
    invoke-virtual {p0, v1}, Ljava/util/ArrayList;->remove(Ljava/lang/Object;)Z

    .line 117
    .line 118
    .line 119
    move-result p0

    .line 120
    if-eqz p0, :cond_2

    .line 121
    .line 122
    invoke-interface {v2, v0}, Landroidx/activity/result/ActivityResultCallback;->c(Ljava/lang/Object;)V

    .line 123
    .line 124
    .line 125
    :cond_2
    :goto_1
    return-void

    .line 126
    :pswitch_4
    check-cast p0, Lqq;

    .line 127
    .line 128
    check-cast v2, Ltd2;

    .line 129
    .line 130
    invoke-static {v2}, Lpq;->c(Ltd2;)I

    .line 131
    .line 132
    .line 133
    move-result v0

    .line 134
    invoke-virtual {p0, v0, v1}, Lqq;->d(II)V

    .line 135
    .line 136
    .line 137
    return-void

    .line 138
    nop

    .line 139
    :pswitch_data_0
    .packed-switch 0x0
        :pswitch_4
        :pswitch_3
        :pswitch_2
        :pswitch_1
        :pswitch_0
    .end packed-switch
.end method
