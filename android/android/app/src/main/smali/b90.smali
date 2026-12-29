.class public final Lb90;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Ld72;


# instance fields
.field public final synthetic W:B

.field public X:B

.field public final Y:Ljava/lang/Object;

.field public Z:Ljava/lang/Object;


# direct methods
.method public constructor <init>()V
    .locals 2

    .line 1
    const/4 v0, 0x3

    .line 2
    iput-byte v0, p0, Lb90;->W:B

    .line 3
    .line 4
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 5
    .line 6
    .line 7
    new-instance v0, Lya;

    .line 8
    .line 9
    const/4 v1, 0x0

    .line 10
    invoke-direct {v0, v1}, Lsm2;-><init>(I)V

    .line 11
    .line 12
    .line 13
    invoke-static {v0}, Ljava/util/Collections;->synchronizedMap(Ljava/util/Map;)Ljava/util/Map;

    .line 14
    .line 15
    .line 16
    move-result-object v0

    .line 17
    iput-object v0, p0, Lb90;->Y:Ljava/lang/Object;

    .line 18
    .line 19
    iput-byte v1, p0, Lb90;->X:B

    .line 20
    .line 21
    return-void
.end method

.method public synthetic constructor <init>(Ljava/lang/Object;Ljava/lang/Object;IB)V
    .locals 0

    .line 22
    iput-byte p4, p0, Lb90;->W:B

    iput-object p1, p0, Lb90;->Y:Ljava/lang/Object;

    iput-object p2, p0, Lb90;->Z:Ljava/lang/Object;

    iput-byte p3, p0, Lb90;->X:B

    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    return-void
.end method


# virtual methods
.method public final a(Lsd3;)V
    .locals 4

    .line 1
    iget-object v0, p0, Lb90;->Y:Ljava/lang/Object;

    .line 2
    .line 3
    check-cast v0, Ljava/util/Map;

    .line 4
    .line 5
    const-string v1, "ConnectionlessLifecycleHelper"

    .line 6
    .line 7
    invoke-interface {v0, v1}, Ljava/util/Map;->containsKey(Ljava/lang/Object;)Z

    .line 8
    .line 9
    .line 10
    move-result v2

    .line 11
    if-nez v2, :cond_1

    .line 12
    .line 13
    invoke-interface {v0, v1, p1}, Ljava/util/Map;->put(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;

    .line 14
    .line 15
    .line 16
    iget-byte v0, p0, Lb90;->X:B

    .line 17
    .line 18
    if-lez v0, :cond_0

    .line 19
    .line 20
    new-instance v0, Lhf3;

    .line 21
    .line 22
    invoke-static {}, Landroid/os/Looper;->getMainLooper()Landroid/os/Looper;

    .line 23
    .line 24
    .line 25
    move-result-object v1

    .line 26
    const/4 v2, 0x3

    .line 27
    invoke-direct {v0, v1, v2}, Lhf3;-><init>(Landroid/os/Looper;B)V

    .line 28
    .line 29
    .line 30
    new-instance v1, Lyz0;

    .line 31
    .line 32
    const/16 v2, 0x17

    .line 33
    .line 34
    const/4 v3, 0x0

    .line 35
    invoke-direct {v1, p0, p1, v2, v3}, Lyz0;-><init>(Ljava/lang/Object;Ljava/lang/Object;BZ)V

    .line 36
    .line 37
    .line 38
    invoke-virtual {v0, v1}, Landroid/os/Handler;->post(Ljava/lang/Runnable;)Z

    .line 39
    .line 40
    .line 41
    :cond_0
    return-void

    .line 42
    :cond_1
    const-string p0, "LifecycleCallback with tag ConnectionlessLifecycleHelper already added to this fragment."

    .line 43
    .line 44
    invoke-static {p0}, Lkk;->h(Ljava/lang/String;)V

    .line 45
    .line 46
    .line 47
    return-void
.end method

.method public final b(IILandroid/content/Intent;)V
    .locals 8

    .line 1
    iget-object p0, p0, Lb90;->Y:Ljava/lang/Object;

    .line 2
    .line 3
    check-cast p0, Ljava/util/Map;

    .line 4
    .line 5
    invoke-interface {p0}, Ljava/util/Map;->values()Ljava/util/Collection;

    .line 6
    .line 7
    .line 8
    move-result-object p0

    .line 9
    invoke-interface {p0}, Ljava/util/Collection;->iterator()Ljava/util/Iterator;

    .line 10
    .line 11
    .line 12
    move-result-object p0

    .line 13
    :cond_0
    :goto_0
    invoke-interface {p0}, Ljava/util/Iterator;->hasNext()Z

    .line 14
    .line 15
    .line 16
    move-result v0

    .line 17
    if-eqz v0, :cond_6

    .line 18
    .line 19
    invoke-interface {p0}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 20
    .line 21
    .line 22
    move-result-object v0

    .line 23
    check-cast v0, Lsd3;

    .line 24
    .line 25
    iget-object v1, v0, Lsd3;->Y:Ljava/util/concurrent/atomic/AtomicReference;

    .line 26
    .line 27
    iget-object v2, v0, Lsd3;->c0:Le11;

    .line 28
    .line 29
    iget-object v3, v0, Lsd3;->Y:Ljava/util/concurrent/atomic/AtomicReference;

    .line 30
    .line 31
    invoke-virtual {v1}, Ljava/util/concurrent/atomic/AtomicReference;->get()Ljava/lang/Object;

    .line 32
    .line 33
    .line 34
    move-result-object v1

    .line 35
    check-cast v1, Laf3;

    .line 36
    .line 37
    const/4 v4, 0x3

    .line 38
    const/4 v5, 0x0

    .line 39
    const/4 v6, 0x1

    .line 40
    if-eq p1, v6, :cond_2

    .line 41
    .line 42
    const/4 v6, 0x2

    .line 43
    if-ne p1, v6, :cond_5

    .line 44
    .line 45
    iget-object v6, v0, Lsd3;->a0:La11;

    .line 46
    .line 47
    invoke-virtual {v0}, Lsd3;->a()Landroid/app/Activity;

    .line 48
    .line 49
    .line 50
    move-result-object v0

    .line 51
    sget v7, Lb11;->a:I

    .line 52
    .line 53
    invoke-virtual {v6, v0, v7}, Lb11;->b(Landroid/content/Context;I)I

    .line 54
    .line 55
    .line 56
    move-result v0

    .line 57
    if-nez v0, :cond_1

    .line 58
    .line 59
    invoke-virtual {v3, v5}, Ljava/util/concurrent/atomic/AtomicReference;->set(Ljava/lang/Object;)V

    .line 60
    .line 61
    .line 62
    iget-object v0, v2, Le11;->n:Lhf3;

    .line 63
    .line 64
    invoke-virtual {v0, v4}, Landroid/os/Handler;->obtainMessage(I)Landroid/os/Message;

    .line 65
    .line 66
    .line 67
    move-result-object v1

    .line 68
    invoke-virtual {v0, v1}, Landroid/os/Handler;->sendMessage(Landroid/os/Message;)Z

    .line 69
    .line 70
    .line 71
    goto :goto_0

    .line 72
    :cond_1
    if-eqz v1, :cond_0

    .line 73
    .line 74
    iget-object v4, v1, Laf3;->b:Li50;

    .line 75
    .line 76
    iget v4, v4, Li50;->X:I

    .line 77
    .line 78
    const/16 v6, 0x12

    .line 79
    .line 80
    if-ne v4, v6, :cond_5

    .line 81
    .line 82
    if-ne v0, v6, :cond_5

    .line 83
    .line 84
    goto :goto_0

    .line 85
    :cond_2
    const/4 v0, -0x1

    .line 86
    if-ne p2, v0, :cond_3

    .line 87
    .line 88
    invoke-virtual {v3, v5}, Ljava/util/concurrent/atomic/AtomicReference;->set(Ljava/lang/Object;)V

    .line 89
    .line 90
    .line 91
    iget-object v0, v2, Le11;->n:Lhf3;

    .line 92
    .line 93
    invoke-virtual {v0, v4}, Landroid/os/Handler;->obtainMessage(I)Landroid/os/Message;

    .line 94
    .line 95
    .line 96
    move-result-object v1

    .line 97
    invoke-virtual {v0, v1}, Landroid/os/Handler;->sendMessage(Landroid/os/Message;)Z

    .line 98
    .line 99
    .line 100
    goto :goto_0

    .line 101
    :cond_3
    if-nez p2, :cond_5

    .line 102
    .line 103
    if-eqz v1, :cond_0

    .line 104
    .line 105
    const/16 v0, 0xd

    .line 106
    .line 107
    if-eqz p3, :cond_4

    .line 108
    .line 109
    const-string v4, "<<ResolutionFailureErrorDetail>>"

    .line 110
    .line 111
    invoke-virtual {p3, v4, v0}, Landroid/content/Intent;->getIntExtra(Ljava/lang/String;I)I

    .line 112
    .line 113
    .line 114
    move-result v0

    .line 115
    :cond_4
    new-instance v4, Li50;

    .line 116
    .line 117
    iget-object v7, v1, Laf3;->b:Li50;

    .line 118
    .line 119
    invoke-virtual {v7}, Li50;->toString()Ljava/lang/String;

    .line 120
    .line 121
    .line 122
    move-result-object v7

    .line 123
    invoke-direct {v4, v6, v0, v5, v7}, Li50;-><init>(IILandroid/app/PendingIntent;Ljava/lang/String;)V

    .line 124
    .line 125
    .line 126
    iget v0, v1, Laf3;->a:I

    .line 127
    .line 128
    invoke-virtual {v3, v5}, Ljava/util/concurrent/atomic/AtomicReference;->set(Ljava/lang/Object;)V

    .line 129
    .line 130
    .line 131
    invoke-virtual {v2, v4, v0}, Le11;->g(Li50;I)V

    .line 132
    .line 133
    .line 134
    goto :goto_0

    .line 135
    :cond_5
    if-eqz v1, :cond_0

    .line 136
    .line 137
    iget-object v0, v1, Laf3;->b:Li50;

    .line 138
    .line 139
    iget v1, v1, Laf3;->a:I

    .line 140
    .line 141
    invoke-virtual {v3, v5}, Ljava/util/concurrent/atomic/AtomicReference;->set(Ljava/lang/Object;)V

    .line 142
    .line 143
    .line 144
    invoke-virtual {v2, v0, v1}, Le11;->g(Li50;I)V

    .line 145
    .line 146
    .line 147
    goto/16 :goto_0

    .line 148
    .line 149
    :cond_6
    return-void
.end method

.method public final c(Landroid/os/Bundle;)V
    .locals 2

    .line 1
    const/4 v0, 0x1

    .line 2
    iput-byte v0, p0, Lb90;->X:B

    .line 3
    .line 4
    iput-object p1, p0, Lb90;->Z:Ljava/lang/Object;

    .line 5
    .line 6
    iget-object p0, p0, Lb90;->Y:Ljava/lang/Object;

    .line 7
    .line 8
    check-cast p0, Ljava/util/Map;

    .line 9
    .line 10
    invoke-interface {p0}, Ljava/util/Map;->entrySet()Ljava/util/Set;

    .line 11
    .line 12
    .line 13
    move-result-object p0

    .line 14
    invoke-interface {p0}, Ljava/util/Set;->iterator()Ljava/util/Iterator;

    .line 15
    .line 16
    .line 17
    move-result-object p0

    .line 18
    :goto_0
    invoke-interface {p0}, Ljava/util/Iterator;->hasNext()Z

    .line 19
    .line 20
    .line 21
    move-result v0

    .line 22
    if-eqz v0, :cond_1

    .line 23
    .line 24
    invoke-interface {p0}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 25
    .line 26
    .line 27
    move-result-object v0

    .line 28
    check-cast v0, Ljava/util/Map$Entry;

    .line 29
    .line 30
    invoke-interface {v0}, Ljava/util/Map$Entry;->getValue()Ljava/lang/Object;

    .line 31
    .line 32
    .line 33
    move-result-object v1

    .line 34
    check-cast v1, Lsd3;

    .line 35
    .line 36
    if-eqz p1, :cond_0

    .line 37
    .line 38
    invoke-interface {v0}, Ljava/util/Map$Entry;->getKey()Ljava/lang/Object;

    .line 39
    .line 40
    .line 41
    move-result-object v0

    .line 42
    check-cast v0, Ljava/lang/String;

    .line 43
    .line 44
    invoke-virtual {p1, v0}, Landroid/os/Bundle;->getBundle(Ljava/lang/String;)Landroid/os/Bundle;

    .line 45
    .line 46
    .line 47
    move-result-object v0

    .line 48
    goto :goto_1

    .line 49
    :cond_0
    const/4 v0, 0x0

    .line 50
    :goto_1
    invoke-virtual {v1, v0}, Lsd3;->b(Landroid/os/Bundle;)V

    .line 51
    .line 52
    .line 53
    goto :goto_0

    .line 54
    :cond_1
    return-void
.end method

.method public final d(Landroid/os/Bundle;)V
    .locals 6

    .line 1
    if-eqz p1, :cond_1

    .line 2
    .line 3
    iget-object p0, p0, Lb90;->Y:Ljava/lang/Object;

    .line 4
    .line 5
    check-cast p0, Ljava/util/Map;

    .line 6
    .line 7
    invoke-interface {p0}, Ljava/util/Map;->entrySet()Ljava/util/Set;

    .line 8
    .line 9
    .line 10
    move-result-object p0

    .line 11
    invoke-interface {p0}, Ljava/util/Set;->iterator()Ljava/util/Iterator;

    .line 12
    .line 13
    .line 14
    move-result-object p0

    .line 15
    :goto_0
    invoke-interface {p0}, Ljava/util/Iterator;->hasNext()Z

    .line 16
    .line 17
    .line 18
    move-result v0

    .line 19
    if-eqz v0, :cond_1

    .line 20
    .line 21
    invoke-interface {p0}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 22
    .line 23
    .line 24
    move-result-object v0

    .line 25
    check-cast v0, Ljava/util/Map$Entry;

    .line 26
    .line 27
    new-instance v1, Landroid/os/Bundle;

    .line 28
    .line 29
    invoke-direct {v1}, Landroid/os/Bundle;-><init>()V

    .line 30
    .line 31
    .line 32
    invoke-interface {v0}, Ljava/util/Map$Entry;->getValue()Ljava/lang/Object;

    .line 33
    .line 34
    .line 35
    move-result-object v2

    .line 36
    check-cast v2, Lsd3;

    .line 37
    .line 38
    iget-object v2, v2, Lsd3;->Y:Ljava/util/concurrent/atomic/AtomicReference;

    .line 39
    .line 40
    invoke-virtual {v2}, Ljava/util/concurrent/atomic/AtomicReference;->get()Ljava/lang/Object;

    .line 41
    .line 42
    .line 43
    move-result-object v2

    .line 44
    check-cast v2, Laf3;

    .line 45
    .line 46
    if-eqz v2, :cond_0

    .line 47
    .line 48
    iget-object v3, v2, Laf3;->b:Li50;

    .line 49
    .line 50
    const-string v4, "resolving_error"

    .line 51
    .line 52
    const/4 v5, 0x1

    .line 53
    invoke-virtual {v1, v4, v5}, Landroid/os/BaseBundle;->putBoolean(Ljava/lang/String;Z)V

    .line 54
    .line 55
    .line 56
    const-string v4, "failed_client_id"

    .line 57
    .line 58
    iget v2, v2, Laf3;->a:I

    .line 59
    .line 60
    invoke-virtual {v1, v4, v2}, Landroid/os/BaseBundle;->putInt(Ljava/lang/String;I)V

    .line 61
    .line 62
    .line 63
    iget v2, v3, Li50;->X:I

    .line 64
    .line 65
    const-string v4, "failed_status"

    .line 66
    .line 67
    invoke-virtual {v1, v4, v2}, Landroid/os/BaseBundle;->putInt(Ljava/lang/String;I)V

    .line 68
    .line 69
    .line 70
    iget-object v2, v3, Li50;->Y:Landroid/app/PendingIntent;

    .line 71
    .line 72
    const-string v3, "failed_resolution"

    .line 73
    .line 74
    invoke-virtual {v1, v3, v2}, Landroid/os/Bundle;->putParcelable(Ljava/lang/String;Landroid/os/Parcelable;)V

    .line 75
    .line 76
    .line 77
    :cond_0
    invoke-interface {v0}, Ljava/util/Map$Entry;->getKey()Ljava/lang/Object;

    .line 78
    .line 79
    .line 80
    move-result-object v0

    .line 81
    check-cast v0, Ljava/lang/String;

    .line 82
    .line 83
    invoke-virtual {p1, v0, v1}, Landroid/os/Bundle;->putBundle(Ljava/lang/String;Landroid/os/Bundle;)V

    .line 84
    .line 85
    .line 86
    goto :goto_0

    .line 87
    :cond_1
    return-void
.end method

.method public final get()Ljava/lang/Object;
    .locals 24

    .line 1
    move-object/from16 v0, p0

    .line 2
    .line 3
    iget-byte v1, v0, Lb90;->W:B

    .line 4
    .line 5
    const/4 v2, 0x0

    .line 6
    const/4 v3, 0x2

    .line 7
    const/4 v4, 0x0

    .line 8
    const/4 v5, 0x1

    .line 9
    packed-switch v1, :pswitch_data_0

    .line 10
    .line 11
    .line 12
    iget-byte v1, v0, Lb90;->X:B

    .line 13
    .line 14
    const/4 v2, 0x3

    .line 15
    packed-switch v1, :pswitch_data_1

    .line 16
    .line 17
    .line 18
    new-instance v0, Ljava/lang/AssertionError;

    .line 19
    .line 20
    invoke-direct {v0, v1}, Ljava/lang/AssertionError;-><init>(I)V

    .line 21
    .line 22
    .line 23
    throw v0

    .line 24
    :pswitch_0
    new-instance v0, Ln21;

    .line 25
    .line 26
    invoke-direct {v0}, Ln21;-><init>()V

    .line 27
    .line 28
    .line 29
    goto/16 :goto_5

    .line 30
    .line 31
    :pswitch_1
    new-instance v1, Lv60;

    .line 32
    .line 33
    iget-object v2, v0, Lb90;->Z:Ljava/lang/Object;

    .line 34
    .line 35
    check-cast v2, Lf90;

    .line 36
    .line 37
    iget-object v2, v2, Lf90;->g:Leo2;

    .line 38
    .line 39
    invoke-virtual {v2}, Leo2;->get()Ljava/lang/Object;

    .line 40
    .line 41
    .line 42
    move-result-object v2

    .line 43
    check-cast v2, Lf21;

    .line 44
    .line 45
    iget-object v3, v0, Lb90;->Z:Ljava/lang/Object;

    .line 46
    .line 47
    check-cast v3, Lf90;

    .line 48
    .line 49
    iget-object v3, v3, Lf90;->d:Ld72;

    .line 50
    .line 51
    invoke-interface {v3}, Ljavax/inject/Provider;->get()Ljava/lang/Object;

    .line 52
    .line 53
    .line 54
    move-result-object v3

    .line 55
    check-cast v3, Lot;

    .line 56
    .line 57
    iget-object v4, v0, Lb90;->Z:Ljava/lang/Object;

    .line 58
    .line 59
    check-cast v4, Lf90;

    .line 60
    .line 61
    iget-object v4, v4, Lf90;->t:Ld72;

    .line 62
    .line 63
    invoke-interface {v4}, Ljavax/inject/Provider;->get()Ljava/lang/Object;

    .line 64
    .line 65
    .line 66
    move-result-object v4

    .line 67
    check-cast v4, Ln21;

    .line 68
    .line 69
    iget-object v0, v0, Lb90;->Z:Ljava/lang/Object;

    .line 70
    .line 71
    check-cast v0, Lf90;

    .line 72
    .line 73
    iget-object v0, v0, Lf90;->e:Ld72;

    .line 74
    .line 75
    invoke-interface {v0}, Ljavax/inject/Provider;->get()Ljava/lang/Object;

    .line 76
    .line 77
    .line 78
    move-result-object v0

    .line 79
    check-cast v0, Lpm1;

    .line 80
    .line 81
    invoke-direct {v1, v2, v3, v4, v0}, Lv60;-><init>(Lf21;Lot;Ln21;Lpm1;)V

    .line 82
    .line 83
    .line 84
    :goto_0
    move-object v0, v1

    .line 85
    goto/16 :goto_5

    .line 86
    .line 87
    :pswitch_2
    new-instance v1, Lts;

    .line 88
    .line 89
    iget-object v2, v0, Lb90;->Z:Ljava/lang/Object;

    .line 90
    .line 91
    check-cast v2, Lf90;

    .line 92
    .line 93
    iget-object v2, v2, Lf90;->p:Ld72;

    .line 94
    .line 95
    invoke-interface {v2}, Ljavax/inject/Provider;->get()Ljava/lang/Object;

    .line 96
    .line 97
    .line 98
    move-result-object v2

    .line 99
    check-cast v2, Li21;

    .line 100
    .line 101
    iget-object v3, v0, Lb90;->Z:Ljava/lang/Object;

    .line 102
    .line 103
    check-cast v3, Lf90;

    .line 104
    .line 105
    iget-object v3, v3, Lf90;->g:Leo2;

    .line 106
    .line 107
    invoke-virtual {v3}, Leo2;->get()Ljava/lang/Object;

    .line 108
    .line 109
    .line 110
    move-result-object v3

    .line 111
    check-cast v3, Lf21;

    .line 112
    .line 113
    iget-object v0, v0, Lb90;->Z:Ljava/lang/Object;

    .line 114
    .line 115
    check-cast v0, Lf90;

    .line 116
    .line 117
    iget-object v0, v0, Lf90;->q:Ld72;

    .line 118
    .line 119
    invoke-interface {v0}, Ljavax/inject/Provider;->get()Ljava/lang/Object;

    .line 120
    .line 121
    .line 122
    move-result-object v0

    .line 123
    check-cast v0, Lp70;

    .line 124
    .line 125
    invoke-direct {v1, v2, v3, v0}, Lts;-><init>(Li21;Lf21;Lp70;)V

    .line 126
    .line 127
    .line 128
    goto :goto_0

    .line 129
    :pswitch_3
    iget-object v1, v0, Lb90;->Y:Ljava/lang/Object;

    .line 130
    .line 131
    check-cast v1, Lh90;

    .line 132
    .line 133
    iget-object v1, v1, Lh90;->f:Ld72;

    .line 134
    .line 135
    invoke-interface {v1}, Ljavax/inject/Provider;->get()Ljava/lang/Object;

    .line 136
    .line 137
    .line 138
    move-result-object v1

    .line 139
    check-cast v1, Lbx2;

    .line 140
    .line 141
    iget-object v0, v0, Lb90;->Y:Ljava/lang/Object;

    .line 142
    .line 143
    check-cast v0, Lh90;

    .line 144
    .line 145
    iget-object v0, v0, Lh90;->d:Ld72;

    .line 146
    .line 147
    invoke-interface {v0}, Ljavax/inject/Provider;->get()Ljava/lang/Object;

    .line 148
    .line 149
    .line 150
    move-result-object v0

    .line 151
    check-cast v0, Lzg1;

    .line 152
    .line 153
    invoke-virtual {v1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 154
    .line 155
    .line 156
    invoke-virtual {v0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 157
    .line 158
    .line 159
    new-instance v2, Lir2;

    .line 160
    .line 161
    invoke-direct {v2, v0}, Lbh1;-><init>(Lzg1;)V

    .line 162
    .line 163
    .line 164
    iget-object v0, v1, Lbx2;->e:Li70;

    .line 165
    .line 166
    new-instance v1, Ll70;

    .line 167
    .line 168
    const-string v3, "CXCP-Graph"

    .line 169
    .line 170
    invoke-direct {v1, v3}, Ll70;-><init>(Ljava/lang/String;)V

    .line 171
    .line 172
    .line 173
    invoke-static {v0, v1}, Lqy3;->e(Le70;Lg70;)Lg70;

    .line 174
    .line 175
    .line 176
    move-result-object v0

    .line 177
    invoke-static {v2, v0}, Lqy3;->e(Le70;Lg70;)Lg70;

    .line 178
    .line 179
    .line 180
    move-result-object v0

    .line 181
    invoke-static {v0}, Lyy3;->a(Lg70;)Ln60;

    .line 182
    .line 183
    .line 184
    move-result-object v0

    .line 185
    goto/16 :goto_5

    .line 186
    .line 187
    :pswitch_4
    new-instance v0, Li21;

    .line 188
    .line 189
    invoke-direct {v0}, Li21;-><init>()V

    .line 190
    .line 191
    .line 192
    goto/16 :goto_5

    .line 193
    .line 194
    :pswitch_5
    new-instance v1, Lss;

    .line 195
    .line 196
    iget-object v2, v0, Lb90;->Z:Ljava/lang/Object;

    .line 197
    .line 198
    check-cast v2, Lf90;

    .line 199
    .line 200
    iget-object v2, v2, Lf90;->p:Ld72;

    .line 201
    .line 202
    invoke-interface {v2}, Ljavax/inject/Provider;->get()Ljava/lang/Object;

    .line 203
    .line 204
    .line 205
    move-result-object v2

    .line 206
    check-cast v2, Li21;

    .line 207
    .line 208
    iget-object v3, v0, Lb90;->Z:Ljava/lang/Object;

    .line 209
    .line 210
    check-cast v3, Lf90;

    .line 211
    .line 212
    iget-object v3, v3, Lf90;->g:Leo2;

    .line 213
    .line 214
    invoke-virtual {v3}, Leo2;->get()Ljava/lang/Object;

    .line 215
    .line 216
    .line 217
    move-result-object v3

    .line 218
    check-cast v3, Lf21;

    .line 219
    .line 220
    iget-object v0, v0, Lb90;->Z:Ljava/lang/Object;

    .line 221
    .line 222
    check-cast v0, Lf90;

    .line 223
    .line 224
    iget-object v0, v0, Lf90;->q:Ld72;

    .line 225
    .line 226
    invoke-interface {v0}, Ljavax/inject/Provider;->get()Ljava/lang/Object;

    .line 227
    .line 228
    .line 229
    move-result-object v0

    .line 230
    check-cast v0, Lp70;

    .line 231
    .line 232
    invoke-direct {v1, v2, v3, v0}, Lss;-><init>(Li21;Lf21;Lp70;)V

    .line 233
    .line 234
    .line 235
    goto/16 :goto_0

    .line 236
    .line 237
    :pswitch_6
    new-instance v4, Lqx0;

    .line 238
    .line 239
    iget-object v1, v0, Lb90;->Z:Ljava/lang/Object;

    .line 240
    .line 241
    check-cast v1, Lf90;

    .line 242
    .line 243
    iget-object v1, v1, Lf90;->h:Leo2;

    .line 244
    .line 245
    invoke-virtual {v1}, Leo2;->get()Ljava/lang/Object;

    .line 246
    .line 247
    .line 248
    move-result-object v1

    .line 249
    move-object v5, v1

    .line 250
    check-cast v5, Laq2;

    .line 251
    .line 252
    iget-object v1, v0, Lb90;->Z:Ljava/lang/Object;

    .line 253
    .line 254
    check-cast v1, Lf90;

    .line 255
    .line 256
    iget-object v1, v1, Lf90;->k:Ld72;

    .line 257
    .line 258
    invoke-interface {v1}, Ljavax/inject/Provider;->get()Ljava/lang/Object;

    .line 259
    .line 260
    .line 261
    move-result-object v1

    .line 262
    move-object v6, v1

    .line 263
    check-cast v6, Lnx0;

    .line 264
    .line 265
    iget-object v1, v0, Lb90;->Y:Ljava/lang/Object;

    .line 266
    .line 267
    check-cast v1, Lh90;

    .line 268
    .line 269
    iget-object v1, v1, Lh90;->C:Ld72;

    .line 270
    .line 271
    invoke-interface {v1}, Ljavax/inject/Provider;->get()Ljava/lang/Object;

    .line 272
    .line 273
    .line 274
    move-result-object v1

    .line 275
    move-object v7, v1

    .line 276
    check-cast v7, Loq1;

    .line 277
    .line 278
    iget-object v1, v0, Lb90;->Y:Ljava/lang/Object;

    .line 279
    .line 280
    check-cast v1, Lh90;

    .line 281
    .line 282
    iget-object v1, v1, Lh90;->D:Ld72;

    .line 283
    .line 284
    invoke-interface {v1}, Ljavax/inject/Provider;->get()Ljava/lang/Object;

    .line 285
    .line 286
    .line 287
    move-result-object v1

    .line 288
    move-object v8, v1

    .line 289
    check-cast v8, Lgu;

    .line 290
    .line 291
    iget-object v0, v0, Lb90;->Z:Ljava/lang/Object;

    .line 292
    .line 293
    check-cast v0, Lf90;

    .line 294
    .line 295
    iget-object v0, v0, Lf90;->d:Ld72;

    .line 296
    .line 297
    invoke-interface {v0}, Ljavax/inject/Provider;->get()Ljava/lang/Object;

    .line 298
    .line 299
    .line 300
    move-result-object v0

    .line 301
    move-object v9, v0

    .line 302
    check-cast v9, Lot;

    .line 303
    .line 304
    invoke-direct/range {v4 .. v9}, Lqx0;-><init>(Laq2;Lnx0;Loq1;Lgu;Lot;)V

    .line 305
    .line 306
    .line 307
    :goto_1
    move-object v0, v4

    .line 308
    goto/16 :goto_5

    .line 309
    .line 310
    :pswitch_7
    const-wide v0, 0x7fffffffffffffffL

    .line 311
    .line 312
    .line 313
    .line 314
    .line 315
    move-wide v5, v0

    .line 316
    move v3, v4

    .line 317
    :goto_2
    if-ge v3, v2, :cond_1

    .line 318
    .line 319
    invoke-static {}, Landroid/os/SystemClock;->elapsedRealtimeNanos()J

    .line 320
    .line 321
    .line 322
    move-result-wide v7

    .line 323
    invoke-static {}, Ljava/lang/System;->currentTimeMillis()J

    .line 324
    .line 325
    .line 326
    invoke-static {}, Landroid/os/SystemClock;->elapsedRealtimeNanos()J

    .line 327
    .line 328
    .line 329
    move-result-wide v9

    .line 330
    sub-long/2addr v9, v7

    .line 331
    cmp-long v7, v9, v5

    .line 332
    .line 333
    if-gez v7, :cond_0

    .line 334
    .line 335
    move-wide v5, v9

    .line 336
    :cond_0
    add-int/lit8 v3, v3, 0x1

    .line 337
    .line 338
    goto :goto_2

    .line 339
    :cond_1
    :goto_3
    if-ge v4, v2, :cond_3

    .line 340
    .line 341
    invoke-static {}, Ljava/lang/System;->nanoTime()J

    .line 342
    .line 343
    .line 344
    move-result-wide v5

    .line 345
    invoke-static {}, Landroid/os/SystemClock;->elapsedRealtimeNanos()J

    .line 346
    .line 347
    .line 348
    invoke-static {}, Ljava/lang/System;->nanoTime()J

    .line 349
    .line 350
    .line 351
    move-result-wide v7

    .line 352
    sub-long/2addr v7, v5

    .line 353
    cmp-long v3, v7, v0

    .line 354
    .line 355
    if-gez v3, :cond_2

    .line 356
    .line 357
    move-wide v0, v7

    .line 358
    :cond_2
    add-int/lit8 v4, v4, 0x1

    .line 359
    .line 360
    goto :goto_3

    .line 361
    :cond_3
    new-instance v0, Lbu2;

    .line 362
    .line 363
    invoke-direct {v0}, Ljava/lang/Object;-><init>()V

    .line 364
    .line 365
    .line 366
    goto/16 :goto_5

    .line 367
    .line 368
    :pswitch_8
    new-instance v0, Lnx0;

    .line 369
    .line 370
    invoke-direct {v0}, Lnx0;-><init>()V

    .line 371
    .line 372
    .line 373
    goto/16 :goto_5

    .line 374
    .line 375
    :pswitch_9
    iget-object v1, v0, Lb90;->Z:Ljava/lang/Object;

    .line 376
    .line 377
    check-cast v1, Lf90;

    .line 378
    .line 379
    iget-object v1, v1, Lf90;->h:Leo2;

    .line 380
    .line 381
    invoke-virtual {v1}, Leo2;->get()Ljava/lang/Object;

    .line 382
    .line 383
    .line 384
    move-result-object v1

    .line 385
    check-cast v1, Laq2;

    .line 386
    .line 387
    iget-object v2, v0, Lb90;->Z:Ljava/lang/Object;

    .line 388
    .line 389
    check-cast v2, Lf90;

    .line 390
    .line 391
    iget-object v2, v2, Lf90;->i:Leo2;

    .line 392
    .line 393
    iget-object v0, v0, Lb90;->Y:Ljava/lang/Object;

    .line 394
    .line 395
    check-cast v0, Lh90;

    .line 396
    .line 397
    iget-object v0, v0, Lh90;->A:Ld72;

    .line 398
    .line 399
    invoke-interface {v0}, Ljavax/inject/Provider;->get()Ljava/lang/Object;

    .line 400
    .line 401
    .line 402
    move-result-object v0

    .line 403
    check-cast v0, Lbw;

    .line 404
    .line 405
    invoke-virtual {v1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 406
    .line 407
    .line 408
    invoke-virtual {v2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 409
    .line 410
    .line 411
    invoke-virtual {v0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 412
    .line 413
    .line 414
    new-instance v3, Lus2;

    .line 415
    .line 416
    iget-object v4, v1, Laq2;->b0:Lxo1;

    .line 417
    .line 418
    invoke-direct {v3, v1, v2, v0, v4}, Lus2;-><init>(Laq2;Leo2;Lbw;Lxo1;)V

    .line 419
    .line 420
    .line 421
    :goto_4
    move-object v0, v3

    .line 422
    goto/16 :goto_5

    .line 423
    .line 424
    :pswitch_a
    iget-object v1, v0, Lb90;->Z:Ljava/lang/Object;

    .line 425
    .line 426
    check-cast v1, Lf90;

    .line 427
    .line 428
    iget-object v6, v1, Lf90;->a:Lmj3;

    .line 429
    .line 430
    iget-object v7, v6, Lmj3;->Y:Ljava/lang/Object;

    .line 431
    .line 432
    check-cast v7, Lps;

    .line 433
    .line 434
    iget-object v6, v6, Lmj3;->X:Ljava/lang/Object;

    .line 435
    .line 436
    check-cast v6, Ljs;

    .line 437
    .line 438
    iget-object v1, v1, Lf90;->c:Ld72;

    .line 439
    .line 440
    invoke-interface {v1}, Ljavax/inject/Provider;->get()Ljava/lang/Object;

    .line 441
    .line 442
    .line 443
    move-result-object v1

    .line 444
    check-cast v1, Lkn;

    .line 445
    .line 446
    iget-object v8, v0, Lb90;->Y:Ljava/lang/Object;

    .line 447
    .line 448
    check-cast v8, Lh90;

    .line 449
    .line 450
    iget-object v8, v8, Lh90;->z:Ld72;

    .line 451
    .line 452
    invoke-interface {v8}, Ljavax/inject/Provider;->get()Ljava/lang/Object;

    .line 453
    .line 454
    .line 455
    move-result-object v8

    .line 456
    check-cast v8, Lfu;

    .line 457
    .line 458
    iget-object v9, v0, Lb90;->Z:Ljava/lang/Object;

    .line 459
    .line 460
    check-cast v9, Lf90;

    .line 461
    .line 462
    iget-object v9, v9, Lf90;->g:Leo2;

    .line 463
    .line 464
    invoke-virtual {v9}, Leo2;->get()Ljava/lang/Object;

    .line 465
    .line 466
    .line 467
    move-result-object v9

    .line 468
    check-cast v9, Lf21;

    .line 469
    .line 470
    iget-object v10, v0, Lb90;->Z:Ljava/lang/Object;

    .line 471
    .line 472
    check-cast v10, Lf90;

    .line 473
    .line 474
    iget-object v10, v10, Lf90;->h:Leo2;

    .line 475
    .line 476
    invoke-virtual {v10}, Leo2;->get()Ljava/lang/Object;

    .line 477
    .line 478
    .line 479
    move-result-object v10

    .line 480
    check-cast v10, Laq2;

    .line 481
    .line 482
    iget-object v0, v0, Lb90;->Z:Ljava/lang/Object;

    .line 483
    .line 484
    check-cast v0, Lf90;

    .line 485
    .line 486
    iget-object v0, v0, Lf90;->j:Ld72;

    .line 487
    .line 488
    invoke-interface {v0}, Ljavax/inject/Provider;->get()Ljava/lang/Object;

    .line 489
    .line 490
    .line 491
    move-result-object v0

    .line 492
    check-cast v0, Lus2;

    .line 493
    .line 494
    invoke-virtual {v1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 495
    .line 496
    .line 497
    invoke-virtual {v8}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 498
    .line 499
    .line 500
    invoke-virtual {v9}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 501
    .line 502
    .line 503
    invoke-virtual {v10}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 504
    .line 505
    .line 506
    invoke-virtual {v0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 507
    .line 508
    .line 509
    iget-object v8, v1, Lkn;->e:Lnu0;

    .line 510
    .line 511
    new-instance v11, Ll8;

    .line 512
    .line 513
    invoke-direct {v11}, Ljava/lang/Object;-><init>()V

    .line 514
    .line 515
    .line 516
    iput-object v7, v11, Ll8;->W:Ljava/lang/Object;

    .line 517
    .line 518
    iput-object v6, v11, Ll8;->X:Ljava/lang/Object;

    .line 519
    .line 520
    iput-object v9, v11, Ll8;->Y:Ljava/lang/Object;

    .line 521
    .line 522
    iput-object v10, v11, Ll8;->Z:Ljava/lang/Object;

    .line 523
    .line 524
    iput-object v0, v11, Ll8;->a0:Ljava/lang/Object;

    .line 525
    .line 526
    iput-object v1, v11, Ll8;->b0:Ljava/lang/Object;

    .line 527
    .line 528
    new-instance v0, Lag;

    .line 529
    .line 530
    iget-object v6, v8, Lnu0;->X:Ljava/lang/Object;

    .line 531
    .line 532
    check-cast v6, Lh90;

    .line 533
    .line 534
    invoke-direct {v0}, Ljava/lang/Object;-><init>()V

    .line 535
    .line 536
    .line 537
    iput-object v6, v0, Lag;->b:Ljava/lang/Object;

    .line 538
    .line 539
    iput-object v11, v0, Lag;->a:Ljava/lang/Object;

    .line 540
    .line 541
    new-instance v7, Lb90;

    .line 542
    .line 543
    invoke-direct {v7, v6, v0, v5, v5}, Lb90;-><init>(Ljava/lang/Object;Ljava/lang/Object;IB)V

    .line 544
    .line 545
    .line 546
    invoke-static {v7}, Lbh0;->a(Ld72;)Ld72;

    .line 547
    .line 548
    .line 549
    move-result-object v7

    .line 550
    iput-object v7, v0, Lag;->c:Ljava/lang/Object;

    .line 551
    .line 552
    new-instance v7, Lb90;

    .line 553
    .line 554
    invoke-direct {v7, v6, v0, v3, v5}, Lb90;-><init>(Ljava/lang/Object;Ljava/lang/Object;IB)V

    .line 555
    .line 556
    .line 557
    invoke-static {v7}, Lbh0;->a(Ld72;)Ld72;

    .line 558
    .line 559
    .line 560
    move-result-object v3

    .line 561
    iput-object v3, v0, Lag;->d:Ljava/lang/Object;

    .line 562
    .line 563
    new-instance v3, Lb90;

    .line 564
    .line 565
    const/4 v7, 0x4

    .line 566
    invoke-direct {v3, v6, v0, v7, v5}, Lb90;-><init>(Ljava/lang/Object;Ljava/lang/Object;IB)V

    .line 567
    .line 568
    .line 569
    iput-object v3, v0, Lag;->e:Ljava/lang/Object;

    .line 570
    .line 571
    new-instance v3, Lb90;

    .line 572
    .line 573
    const/4 v7, 0x5

    .line 574
    invoke-direct {v3, v6, v0, v7, v5}, Lb90;-><init>(Ljava/lang/Object;Ljava/lang/Object;IB)V

    .line 575
    .line 576
    .line 577
    iput-object v3, v0, Lag;->f:Ljava/lang/Object;

    .line 578
    .line 579
    new-instance v3, Lb90;

    .line 580
    .line 581
    const/4 v7, 0x6

    .line 582
    invoke-direct {v3, v6, v0, v7, v5}, Lb90;-><init>(Ljava/lang/Object;Ljava/lang/Object;IB)V

    .line 583
    .line 584
    .line 585
    iput-object v3, v0, Lag;->g:Ljava/lang/Object;

    .line 586
    .line 587
    new-instance v3, Lb90;

    .line 588
    .line 589
    const/4 v7, 0x7

    .line 590
    invoke-direct {v3, v6, v0, v7, v5}, Lb90;-><init>(Ljava/lang/Object;Ljava/lang/Object;IB)V

    .line 591
    .line 592
    .line 593
    iput-object v3, v0, Lag;->h:Ljava/lang/Object;

    .line 594
    .line 595
    new-instance v3, Lb90;

    .line 596
    .line 597
    invoke-direct {v3, v6, v0, v2, v5}, Lb90;-><init>(Ljava/lang/Object;Ljava/lang/Object;IB)V

    .line 598
    .line 599
    .line 600
    invoke-static {v3}, Lbh0;->a(Ld72;)Ld72;

    .line 601
    .line 602
    .line 603
    move-result-object v2

    .line 604
    iput-object v2, v0, Lag;->i:Ljava/lang/Object;

    .line 605
    .line 606
    new-instance v2, Lb90;

    .line 607
    .line 608
    invoke-direct {v2, v6, v0, v4, v5}, Lb90;-><init>(Ljava/lang/Object;Ljava/lang/Object;IB)V

    .line 609
    .line 610
    .line 611
    invoke-static {v2}, Lbh0;->a(Ld72;)Ld72;

    .line 612
    .line 613
    .line 614
    move-result-object v2

    .line 615
    iput-object v2, v0, Lag;->j:Ljava/lang/Object;

    .line 616
    .line 617
    iget-object v0, v0, Lag;->j:Ljava/lang/Object;

    .line 618
    .line 619
    check-cast v0, Ld72;

    .line 620
    .line 621
    invoke-interface {v0}, Ljavax/inject/Provider;->get()Ljava/lang/Object;

    .line 622
    .line 623
    .line 624
    move-result-object v0

    .line 625
    check-cast v0, Lao;

    .line 626
    .line 627
    iget-object v2, v1, Lkn;->f:Ljava/lang/Object;

    .line 628
    .line 629
    monitor-enter v2

    .line 630
    :try_start_0
    iget-object v1, v1, Lkn;->g:Ljava/util/LinkedHashSet;

    .line 631
    .line 632
    invoke-interface {v1, v0}, Ljava/util/Set;->add(Ljava/lang/Object;)Z
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    .line 633
    .line 634
    .line 635
    monitor-exit v2

    .line 636
    invoke-static {v0}, Lrv3;->a(Ljava/lang/Object;)V

    .line 637
    .line 638
    .line 639
    goto/16 :goto_5

    .line 640
    .line 641
    :catchall_0
    move-exception v0

    .line 642
    monitor-exit v2

    .line 643
    throw v0

    .line 644
    :pswitch_b
    iget-object v1, v0, Lb90;->Z:Ljava/lang/Object;

    .line 645
    .line 646
    check-cast v1, Lf90;

    .line 647
    .line 648
    new-instance v2, Lgd1;

    .line 649
    .line 650
    iget-object v3, v1, Lf90;->b:Lh90;

    .line 651
    .line 652
    iget-object v4, v3, Lh90;->f:Ld72;

    .line 653
    .line 654
    invoke-interface {v4}, Ljavax/inject/Provider;->get()Ljava/lang/Object;

    .line 655
    .line 656
    .line 657
    move-result-object v4

    .line 658
    check-cast v4, Lbx2;

    .line 659
    .line 660
    iget-object v5, v3, Lh90;->a:Lnu0;

    .line 661
    .line 662
    iget-object v5, v5, Lnu0;->X:Ljava/lang/Object;

    .line 663
    .line 664
    iget-object v1, v1, Lf90;->d:Ld72;

    .line 665
    .line 666
    invoke-interface {v1}, Ljavax/inject/Provider;->get()Ljava/lang/Object;

    .line 667
    .line 668
    .line 669
    move-result-object v1

    .line 670
    check-cast v1, Lot;

    .line 671
    .line 672
    iget-object v3, v3, Lh90;->C:Ld72;

    .line 673
    .line 674
    invoke-interface {v3}, Ljavax/inject/Provider;->get()Ljava/lang/Object;

    .line 675
    .line 676
    .line 677
    move-result-object v3

    .line 678
    check-cast v3, Loq1;

    .line 679
    .line 680
    invoke-virtual {v4}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 681
    .line 682
    .line 683
    invoke-virtual {v1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 684
    .line 685
    .line 686
    invoke-virtual {v3}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 687
    .line 688
    .line 689
    invoke-direct {v2}, Ljava/lang/Object;-><init>()V

    .line 690
    .line 691
    .line 692
    new-instance v3, La4;

    .line 693
    .line 694
    invoke-direct {v3, v1}, La4;-><init>(Lot;)V

    .line 695
    .line 696
    .line 697
    new-instance v1, Lxt2;

    .line 698
    .line 699
    invoke-direct {v1, v3}, Lxt2;-><init>(Lsy0;)V

    .line 700
    .line 701
    .line 702
    iget-object v0, v0, Lb90;->Y:Ljava/lang/Object;

    .line 703
    .line 704
    check-cast v0, Lh90;

    .line 705
    .line 706
    iget-object v0, v0, Lh90;->a:Lnu0;

    .line 707
    .line 708
    move-object v0, v2

    .line 709
    goto/16 :goto_5

    .line 710
    .line 711
    :pswitch_c
    new-instance v3, Laq2;

    .line 712
    .line 713
    iget-object v1, v0, Lb90;->Z:Ljava/lang/Object;

    .line 714
    .line 715
    check-cast v1, Lf90;

    .line 716
    .line 717
    iget-object v1, v1, Lf90;->d:Ld72;

    .line 718
    .line 719
    invoke-interface {v1}, Ljavax/inject/Provider;->get()Ljava/lang/Object;

    .line 720
    .line 721
    .line 722
    move-result-object v1

    .line 723
    move-object v4, v1

    .line 724
    check-cast v4, Lot;

    .line 725
    .line 726
    iget-object v1, v0, Lb90;->Z:Ljava/lang/Object;

    .line 727
    .line 728
    check-cast v1, Lf90;

    .line 729
    .line 730
    iget-object v2, v1, Lf90;->a:Lmj3;

    .line 731
    .line 732
    iget-object v2, v2, Lmj3;->X:Ljava/lang/Object;

    .line 733
    .line 734
    move-object v5, v2

    .line 735
    check-cast v5, Ljs;

    .line 736
    .line 737
    iget-object v1, v1, Lf90;->f:Ld72;

    .line 738
    .line 739
    invoke-interface {v1}, Ljavax/inject/Provider;->get()Ljava/lang/Object;

    .line 740
    .line 741
    .line 742
    move-result-object v1

    .line 743
    move-object v6, v1

    .line 744
    check-cast v6, Lgd1;

    .line 745
    .line 746
    iget-object v1, v0, Lb90;->Z:Ljava/lang/Object;

    .line 747
    .line 748
    check-cast v1, Lf90;

    .line 749
    .line 750
    iget-object v7, v1, Lf90;->i:Leo2;

    .line 751
    .line 752
    iget-object v0, v0, Lb90;->Y:Ljava/lang/Object;

    .line 753
    .line 754
    check-cast v0, Lh90;

    .line 755
    .line 756
    iget-object v0, v0, Lh90;->C:Ld72;

    .line 757
    .line 758
    invoke-interface {v0}, Ljavax/inject/Provider;->get()Ljava/lang/Object;

    .line 759
    .line 760
    .line 761
    move-result-object v0

    .line 762
    move-object v8, v0

    .line 763
    check-cast v8, Loq1;

    .line 764
    .line 765
    invoke-direct/range {v3 .. v8}, Laq2;-><init>(Lot;Ljs;Lgd1;Leo2;Loq1;)V

    .line 766
    .line 767
    .line 768
    goto/16 :goto_4

    .line 769
    .line 770
    :pswitch_d
    iget-object v1, v0, Lb90;->Z:Ljava/lang/Object;

    .line 771
    .line 772
    check-cast v1, Lf90;

    .line 773
    .line 774
    iget-object v1, v1, Lf90;->h:Leo2;

    .line 775
    .line 776
    invoke-virtual {v1}, Leo2;->get()Ljava/lang/Object;

    .line 777
    .line 778
    .line 779
    move-result-object v1

    .line 780
    check-cast v1, Laq2;

    .line 781
    .line 782
    iget-object v2, v0, Lb90;->Z:Ljava/lang/Object;

    .line 783
    .line 784
    check-cast v2, Lf90;

    .line 785
    .line 786
    iget-object v2, v2, Lf90;->k:Ld72;

    .line 787
    .line 788
    invoke-interface {v2}, Ljavax/inject/Provider;->get()Ljava/lang/Object;

    .line 789
    .line 790
    .line 791
    move-result-object v2

    .line 792
    check-cast v2, Lnx0;

    .line 793
    .line 794
    iget-object v3, v0, Lb90;->Z:Ljava/lang/Object;

    .line 795
    .line 796
    check-cast v3, Lf90;

    .line 797
    .line 798
    iget-object v3, v3, Lf90;->d:Ld72;

    .line 799
    .line 800
    invoke-interface {v3}, Ljavax/inject/Provider;->get()Ljava/lang/Object;

    .line 801
    .line 802
    .line 803
    move-result-object v3

    .line 804
    check-cast v3, Lot;

    .line 805
    .line 806
    iget-object v0, v0, Lb90;->Z:Ljava/lang/Object;

    .line 807
    .line 808
    check-cast v0, Lf90;

    .line 809
    .line 810
    iget-object v0, v0, Lf90;->l:Ld72;

    .line 811
    .line 812
    invoke-interface {v0}, Ljavax/inject/Provider;->get()Ljava/lang/Object;

    .line 813
    .line 814
    .line 815
    move-result-object v0

    .line 816
    check-cast v0, Lbu2;

    .line 817
    .line 818
    invoke-virtual {v1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 819
    .line 820
    .line 821
    invoke-virtual {v2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 822
    .line 823
    .line 824
    invoke-virtual {v3}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 825
    .line 826
    .line 827
    invoke-virtual {v0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 828
    .line 829
    .line 830
    sget-object v0, Landroid/hardware/camera2/CameraCharacteristics;->SENSOR_INFO_TIMESTAMP_SOURCE:Landroid/hardware/camera2/CameraCharacteristics$Key;

    .line 831
    .line 832
    invoke-virtual {v0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 833
    .line 834
    .line 835
    check-cast v3, Lio;

    .line 836
    .line 837
    invoke-virtual {v3, v0}, Lio;->i(Landroid/hardware/camera2/CameraCharacteristics$Key;)Ljava/lang/Object;

    .line 838
    .line 839
    .line 840
    move-result-object v0

    .line 841
    check-cast v0, Ljava/lang/Integer;

    .line 842
    .line 843
    new-instance v0, Lox0;

    .line 844
    .line 845
    invoke-direct {v0, v1, v2}, Lox0;-><init>(Laq2;Lnx0;)V

    .line 846
    .line 847
    .line 848
    goto/16 :goto_5

    .line 849
    .line 850
    :pswitch_e
    iget-object v1, v0, Lb90;->Z:Ljava/lang/Object;

    .line 851
    .line 852
    check-cast v1, Lf90;

    .line 853
    .line 854
    iget-object v2, v1, Lf90;->a:Lmj3;

    .line 855
    .line 856
    iget-object v2, v2, Lmj3;->X:Ljava/lang/Object;

    .line 857
    .line 858
    check-cast v2, Ljs;

    .line 859
    .line 860
    iget-object v1, v1, Lf90;->e:Ld72;

    .line 861
    .line 862
    invoke-interface {v1}, Ljavax/inject/Provider;->get()Ljava/lang/Object;

    .line 863
    .line 864
    .line 865
    move-result-object v1

    .line 866
    check-cast v1, Lpm1;

    .line 867
    .line 868
    iget-object v3, v0, Lb90;->Z:Ljava/lang/Object;

    .line 869
    .line 870
    check-cast v3, Lf90;

    .line 871
    .line 872
    iget-object v3, v3, Lf90;->m:Ld72;

    .line 873
    .line 874
    invoke-interface {v3}, Ljavax/inject/Provider;->get()Ljava/lang/Object;

    .line 875
    .line 876
    .line 877
    move-result-object v3

    .line 878
    check-cast v3, Lox0;

    .line 879
    .line 880
    iget-object v0, v0, Lb90;->Z:Ljava/lang/Object;

    .line 881
    .line 882
    check-cast v0, Lf90;

    .line 883
    .line 884
    iget-object v0, v0, Lf90;->n:Ld72;

    .line 885
    .line 886
    invoke-interface {v0}, Ljavax/inject/Provider;->get()Ljava/lang/Object;

    .line 887
    .line 888
    .line 889
    move-result-object v0

    .line 890
    check-cast v0, Lqx0;

    .line 891
    .line 892
    invoke-virtual {v1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 893
    .line 894
    .line 895
    invoke-virtual {v3}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 896
    .line 897
    .line 898
    invoke-virtual {v0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 899
    .line 900
    .line 901
    new-array v5, v5, [Lfd2;

    .line 902
    .line 903
    aput-object v1, v5, v4

    .line 904
    .line 905
    invoke-static {v5}, Lq20;->i([Ljava/lang/Object;)Ljava/util/ArrayList;

    .line 906
    .line 907
    .line 908
    move-result-object v4

    .line 909
    invoke-virtual {v4, v1}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z

    .line 910
    .line 911
    .line 912
    invoke-virtual {v4, v3}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z

    .line 913
    .line 914
    .line 915
    invoke-virtual {v4, v0}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z

    .line 916
    .line 917
    .line 918
    iget-object v0, v2, Ljs;->j:Ljava/util/List;

    .line 919
    .line 920
    invoke-virtual {v4, v0}, Ljava/util/ArrayList;->addAll(Ljava/util/Collection;)Z

    .line 921
    .line 922
    .line 923
    goto/16 :goto_1

    .line 924
    .line 925
    :pswitch_f
    new-instance v0, Lpm1;

    .line 926
    .line 927
    invoke-direct {v0}, Lpm1;-><init>()V

    .line 928
    .line 929
    .line 930
    goto/16 :goto_5

    .line 931
    .line 932
    :pswitch_10
    new-instance v1, Lf21;

    .line 933
    .line 934
    iget-object v2, v0, Lb90;->Y:Ljava/lang/Object;

    .line 935
    .line 936
    check-cast v2, Lh90;

    .line 937
    .line 938
    iget-object v2, v2, Lh90;->f:Ld72;

    .line 939
    .line 940
    invoke-interface {v2}, Ljavax/inject/Provider;->get()Ljava/lang/Object;

    .line 941
    .line 942
    .line 943
    move-result-object v2

    .line 944
    check-cast v2, Lbx2;

    .line 945
    .line 946
    iget-object v3, v0, Lb90;->Z:Ljava/lang/Object;

    .line 947
    .line 948
    check-cast v3, Lf90;

    .line 949
    .line 950
    iget-object v4, v3, Lf90;->a:Lmj3;

    .line 951
    .line 952
    iget-object v5, v4, Lmj3;->Y:Ljava/lang/Object;

    .line 953
    .line 954
    check-cast v5, Lps;

    .line 955
    .line 956
    iget-object v4, v4, Lmj3;->X:Ljava/lang/Object;

    .line 957
    .line 958
    check-cast v4, Ljs;

    .line 959
    .line 960
    iget-object v3, v3, Lf90;->e:Ld72;

    .line 961
    .line 962
    invoke-interface {v3}, Ljavax/inject/Provider;->get()Ljava/lang/Object;

    .line 963
    .line 964
    .line 965
    move-result-object v3

    .line 966
    check-cast v3, Lpm1;

    .line 967
    .line 968
    iget-object v6, v0, Lb90;->Z:Ljava/lang/Object;

    .line 969
    .line 970
    check-cast v6, Lf90;

    .line 971
    .line 972
    iget-object v6, v6, Lf90;->o:Ld72;

    .line 973
    .line 974
    invoke-interface {v6}, Ljavax/inject/Provider;->get()Ljava/lang/Object;

    .line 975
    .line 976
    .line 977
    move-result-object v6

    .line 978
    check-cast v6, Ljava/util/List;

    .line 979
    .line 980
    iget-object v0, v0, Lb90;->Y:Ljava/lang/Object;

    .line 981
    .line 982
    check-cast v0, Lh90;

    .line 983
    .line 984
    iget-object v0, v0, Lh90;->p:Ld72;

    .line 985
    .line 986
    invoke-interface {v0}, Ljavax/inject/Provider;->get()Ljava/lang/Object;

    .line 987
    .line 988
    .line 989
    move-result-object v0

    .line 990
    move-object v7, v0

    .line 991
    check-cast v7, Laq;

    .line 992
    .line 993
    move-object/from16 v23, v5

    .line 994
    .line 995
    move-object v5, v3

    .line 996
    move-object/from16 v3, v23

    .line 997
    .line 998
    invoke-direct/range {v1 .. v7}, Lf21;-><init>(Lbx2;Lps;Ljs;Lpm1;Ljava/util/List;Laq;)V

    .line 999
    .line 1000
    .line 1001
    goto/16 :goto_0

    .line 1002
    .line 1003
    :pswitch_11
    iget-object v1, v0, Lb90;->Y:Ljava/lang/Object;

    .line 1004
    .line 1005
    check-cast v1, Lh90;

    .line 1006
    .line 1007
    iget-object v1, v1, Lh90;->x:Ld72;

    .line 1008
    .line 1009
    invoke-interface {v1}, Ljavax/inject/Provider;->get()Ljava/lang/Object;

    .line 1010
    .line 1011
    .line 1012
    move-result-object v1

    .line 1013
    check-cast v1, Lhq;

    .line 1014
    .line 1015
    iget-object v2, v0, Lb90;->Z:Ljava/lang/Object;

    .line 1016
    .line 1017
    check-cast v2, Lf90;

    .line 1018
    .line 1019
    iget-object v2, v2, Lf90;->a:Lmj3;

    .line 1020
    .line 1021
    iget-object v0, v0, Lb90;->Y:Ljava/lang/Object;

    .line 1022
    .line 1023
    check-cast v0, Lh90;

    .line 1024
    .line 1025
    iget-object v0, v0, Lh90;->z:Ld72;

    .line 1026
    .line 1027
    invoke-interface {v0}, Ljavax/inject/Provider;->get()Ljava/lang/Object;

    .line 1028
    .line 1029
    .line 1030
    move-result-object v0

    .line 1031
    check-cast v0, Lfu;

    .line 1032
    .line 1033
    invoke-virtual {v1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 1034
    .line 1035
    .line 1036
    invoke-virtual {v0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 1037
    .line 1038
    .line 1039
    iget-object v0, v1, Lhq;->d:Lkn;

    .line 1040
    .line 1041
    invoke-static {v0}, Lrv3;->a(Ljava/lang/Object;)V

    .line 1042
    .line 1043
    .line 1044
    goto/16 :goto_5

    .line 1045
    .line 1046
    :pswitch_12
    iget-object v0, v0, Lb90;->Z:Ljava/lang/Object;

    .line 1047
    .line 1048
    check-cast v0, Lf90;

    .line 1049
    .line 1050
    iget-object v1, v0, Lf90;->a:Lmj3;

    .line 1051
    .line 1052
    iget-object v1, v1, Lmj3;->X:Ljava/lang/Object;

    .line 1053
    .line 1054
    check-cast v1, Ljs;

    .line 1055
    .line 1056
    iget-object v0, v0, Lf90;->c:Ld72;

    .line 1057
    .line 1058
    invoke-interface {v0}, Ljavax/inject/Provider;->get()Ljava/lang/Object;

    .line 1059
    .line 1060
    .line 1061
    move-result-object v0

    .line 1062
    check-cast v0, Lkn;

    .line 1063
    .line 1064
    invoke-virtual {v0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 1065
    .line 1066
    .line 1067
    iget-object v1, v1, Ljs;->a:Ljava/lang/String;

    .line 1068
    .line 1069
    invoke-virtual {v1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 1070
    .line 1071
    .line 1072
    iget-object v0, v0, Lkn;->c:Lzp;

    .line 1073
    .line 1074
    invoke-virtual {v0, v1}, Lzp;->a(Ljava/lang/String;)Lot;

    .line 1075
    .line 1076
    .line 1077
    move-result-object v0

    .line 1078
    goto/16 :goto_5

    .line 1079
    .line 1080
    :pswitch_13
    new-instance v1, Lrs;

    .line 1081
    .line 1082
    iget-object v2, v0, Lb90;->Z:Ljava/lang/Object;

    .line 1083
    .line 1084
    check-cast v2, Lf90;

    .line 1085
    .line 1086
    iget-object v3, v2, Lf90;->a:Lmj3;

    .line 1087
    .line 1088
    iget-object v3, v3, Lmj3;->X:Ljava/lang/Object;

    .line 1089
    .line 1090
    check-cast v3, Ljs;

    .line 1091
    .line 1092
    iget-object v2, v2, Lf90;->d:Ld72;

    .line 1093
    .line 1094
    invoke-interface {v2}, Ljavax/inject/Provider;->get()Ljava/lang/Object;

    .line 1095
    .line 1096
    .line 1097
    move-result-object v2

    .line 1098
    check-cast v2, Lot;

    .line 1099
    .line 1100
    iget-object v4, v0, Lb90;->Z:Ljava/lang/Object;

    .line 1101
    .line 1102
    check-cast v4, Lf90;

    .line 1103
    .line 1104
    iget-object v4, v4, Lf90;->g:Leo2;

    .line 1105
    .line 1106
    invoke-virtual {v4}, Leo2;->get()Ljava/lang/Object;

    .line 1107
    .line 1108
    .line 1109
    move-result-object v4

    .line 1110
    check-cast v4, Lf21;

    .line 1111
    .line 1112
    iget-object v5, v0, Lb90;->Z:Ljava/lang/Object;

    .line 1113
    .line 1114
    check-cast v5, Lf90;

    .line 1115
    .line 1116
    iget-object v5, v5, Lf90;->g:Leo2;

    .line 1117
    .line 1118
    invoke-virtual {v5}, Leo2;->get()Ljava/lang/Object;

    .line 1119
    .line 1120
    .line 1121
    move-result-object v5

    .line 1122
    check-cast v5, Lf21;

    .line 1123
    .line 1124
    iget-object v6, v0, Lb90;->Z:Ljava/lang/Object;

    .line 1125
    .line 1126
    check-cast v6, Lf90;

    .line 1127
    .line 1128
    iget-object v6, v6, Lf90;->h:Leo2;

    .line 1129
    .line 1130
    invoke-virtual {v6}, Leo2;->get()Ljava/lang/Object;

    .line 1131
    .line 1132
    .line 1133
    move-result-object v6

    .line 1134
    check-cast v6, Laq2;

    .line 1135
    .line 1136
    iget-object v7, v0, Lb90;->Z:Ljava/lang/Object;

    .line 1137
    .line 1138
    check-cast v7, Lf90;

    .line 1139
    .line 1140
    iget-object v7, v7, Lf90;->j:Ld72;

    .line 1141
    .line 1142
    invoke-interface {v7}, Ljavax/inject/Provider;->get()Ljava/lang/Object;

    .line 1143
    .line 1144
    .line 1145
    move-result-object v7

    .line 1146
    check-cast v7, Lus2;

    .line 1147
    .line 1148
    iget-object v8, v0, Lb90;->Z:Ljava/lang/Object;

    .line 1149
    .line 1150
    check-cast v8, Lf90;

    .line 1151
    .line 1152
    iget-object v8, v8, Lf90;->i:Leo2;

    .line 1153
    .line 1154
    invoke-virtual {v8}, Leo2;->get()Ljava/lang/Object;

    .line 1155
    .line 1156
    .line 1157
    move-result-object v8

    .line 1158
    check-cast v8, Lao;

    .line 1159
    .line 1160
    iget-object v9, v0, Lb90;->Z:Ljava/lang/Object;

    .line 1161
    .line 1162
    check-cast v9, Lf90;

    .line 1163
    .line 1164
    iget-object v9, v9, Lf90;->m:Ld72;

    .line 1165
    .line 1166
    invoke-interface {v9}, Ljavax/inject/Provider;->get()Ljava/lang/Object;

    .line 1167
    .line 1168
    .line 1169
    move-result-object v9

    .line 1170
    check-cast v9, Lox0;

    .line 1171
    .line 1172
    iget-object v10, v0, Lb90;->Z:Ljava/lang/Object;

    .line 1173
    .line 1174
    check-cast v10, Lf90;

    .line 1175
    .line 1176
    iget-object v10, v10, Lf90;->k:Ld72;

    .line 1177
    .line 1178
    invoke-interface {v10}, Ljavax/inject/Provider;->get()Ljava/lang/Object;

    .line 1179
    .line 1180
    .line 1181
    move-result-object v10

    .line 1182
    check-cast v10, Lnx0;

    .line 1183
    .line 1184
    iget-object v11, v0, Lb90;->Y:Ljava/lang/Object;

    .line 1185
    .line 1186
    check-cast v11, Lh90;

    .line 1187
    .line 1188
    iget-object v11, v11, Lh90;->s:Ld72;

    .line 1189
    .line 1190
    invoke-interface {v11}, Ljavax/inject/Provider;->get()Ljava/lang/Object;

    .line 1191
    .line 1192
    .line 1193
    move-result-object v11

    .line 1194
    check-cast v11, Lmc;

    .line 1195
    .line 1196
    iget-object v12, v0, Lb90;->Z:Ljava/lang/Object;

    .line 1197
    .line 1198
    check-cast v12, Lf90;

    .line 1199
    .line 1200
    iget-object v13, v12, Lf90;->a:Lmj3;

    .line 1201
    .line 1202
    iget-object v13, v13, Lmj3;->Y:Ljava/lang/Object;

    .line 1203
    .line 1204
    check-cast v13, Lps;

    .line 1205
    .line 1206
    iget-object v12, v12, Lf90;->r:Ld72;

    .line 1207
    .line 1208
    invoke-interface {v12}, Ljavax/inject/Provider;->get()Ljava/lang/Object;

    .line 1209
    .line 1210
    .line 1211
    move-result-object v12

    .line 1212
    check-cast v12, Lss;

    .line 1213
    .line 1214
    iget-object v14, v0, Lb90;->Z:Ljava/lang/Object;

    .line 1215
    .line 1216
    check-cast v14, Lf90;

    .line 1217
    .line 1218
    iget-object v14, v14, Lf90;->s:Ld72;

    .line 1219
    .line 1220
    invoke-interface {v14}, Ljavax/inject/Provider;->get()Ljava/lang/Object;

    .line 1221
    .line 1222
    .line 1223
    move-result-object v14

    .line 1224
    check-cast v14, Lts;

    .line 1225
    .line 1226
    iget-object v15, v0, Lb90;->Z:Ljava/lang/Object;

    .line 1227
    .line 1228
    check-cast v15, Lf90;

    .line 1229
    .line 1230
    iget-object v15, v15, Lf90;->p:Ld72;

    .line 1231
    .line 1232
    invoke-interface {v15}, Ljavax/inject/Provider;->get()Ljava/lang/Object;

    .line 1233
    .line 1234
    .line 1235
    move-result-object v15

    .line 1236
    check-cast v15, Li21;

    .line 1237
    .line 1238
    move-object/from16 v16, v1

    .line 1239
    .line 1240
    iget-object v1, v0, Lb90;->Z:Ljava/lang/Object;

    .line 1241
    .line 1242
    check-cast v1, Lf90;

    .line 1243
    .line 1244
    iget-object v1, v1, Lf90;->q:Ld72;

    .line 1245
    .line 1246
    invoke-interface {v1}, Ljavax/inject/Provider;->get()Ljava/lang/Object;

    .line 1247
    .line 1248
    .line 1249
    move-result-object v1

    .line 1250
    check-cast v1, Lp70;

    .line 1251
    .line 1252
    iget-object v0, v0, Lb90;->Z:Ljava/lang/Object;

    .line 1253
    .line 1254
    check-cast v0, Lf90;

    .line 1255
    .line 1256
    iget-object v0, v0, Lf90;->u:Ld72;

    .line 1257
    .line 1258
    invoke-interface {v0}, Ljavax/inject/Provider;->get()Ljava/lang/Object;

    .line 1259
    .line 1260
    .line 1261
    move-result-object v0

    .line 1262
    move-object/from16 v17, v0

    .line 1263
    .line 1264
    check-cast v17, Lv60;

    .line 1265
    .line 1266
    move-object/from16 v23, v16

    .line 1267
    .line 1268
    move-object/from16 v16, v1

    .line 1269
    .line 1270
    move-object/from16 v1, v23

    .line 1271
    .line 1272
    move-object/from16 v23, v3

    .line 1273
    .line 1274
    move-object v3, v2

    .line 1275
    move-object/from16 v2, v23

    .line 1276
    .line 1277
    move-object/from16 v23, v13

    .line 1278
    .line 1279
    move-object v13, v12

    .line 1280
    move-object/from16 v12, v23

    .line 1281
    .line 1282
    invoke-direct/range {v1 .. v17}, Lrs;-><init>(Ljs;Lot;Lf21;Lf21;Laq2;Lus2;Lao;Lox0;Lnx0;Lmc;Lps;Lss;Lts;Li21;Lp70;Lv60;)V

    .line 1283
    .line 1284
    .line 1285
    move-object/from16 v16, v1

    .line 1286
    .line 1287
    move-object/from16 v0, v16

    .line 1288
    .line 1289
    :goto_5
    return-object v0

    .line 1290
    :pswitch_14
    iget-object v1, v0, Lb90;->Y:Ljava/lang/Object;

    .line 1291
    .line 1292
    check-cast v1, Lh90;

    .line 1293
    .line 1294
    iget-object v4, v0, Lb90;->Z:Ljava/lang/Object;

    .line 1295
    .line 1296
    check-cast v4, Lag;

    .line 1297
    .line 1298
    iget-object v6, v4, Lag;->a:Ljava/lang/Object;

    .line 1299
    .line 1300
    check-cast v6, Ll8;

    .line 1301
    .line 1302
    iget-byte v0, v0, Lb90;->X:B

    .line 1303
    .line 1304
    packed-switch v0, :pswitch_data_2

    .line 1305
    .line 1306
    .line 1307
    new-instance v1, Ljava/lang/AssertionError;

    .line 1308
    .line 1309
    invoke-direct {v1, v0}, Ljava/lang/AssertionError;-><init>(I)V

    .line 1310
    .line 1311
    .line 1312
    throw v1

    .line 1313
    :pswitch_15
    new-instance v2, Lk5;

    .line 1314
    .line 1315
    iget-object v0, v1, Lh90;->f:Ld72;

    .line 1316
    .line 1317
    invoke-interface {v0}, Ljavax/inject/Provider;->get()Ljava/lang/Object;

    .line 1318
    .line 1319
    .line 1320
    move-result-object v0

    .line 1321
    move-object v3, v0

    .line 1322
    check-cast v3, Lbx2;

    .line 1323
    .line 1324
    iget-object v0, v6, Ll8;->X:Ljava/lang/Object;

    .line 1325
    .line 1326
    move-object v4, v0

    .line 1327
    check-cast v4, Ljs;

    .line 1328
    .line 1329
    iget-object v0, v6, Ll8;->Z:Ljava/lang/Object;

    .line 1330
    .line 1331
    move-object v5, v0

    .line 1332
    check-cast v5, Laq2;

    .line 1333
    .line 1334
    iget-object v0, v1, Lh90;->j:Ld72;

    .line 1335
    .line 1336
    invoke-interface {v0}, Ljavax/inject/Provider;->get()Ljava/lang/Object;

    .line 1337
    .line 1338
    .line 1339
    move-result-object v0

    .line 1340
    move-object v6, v0

    .line 1341
    check-cast v6, Lzp;

    .line 1342
    .line 1343
    iget-object v0, v1, Lh90;->o:Ld72;

    .line 1344
    .line 1345
    invoke-interface {v0}, Ljavax/inject/Provider;->get()Ljava/lang/Object;

    .line 1346
    .line 1347
    .line 1348
    move-result-object v0

    .line 1349
    move-object v7, v0

    .line 1350
    check-cast v7, Lnq2;

    .line 1351
    .line 1352
    invoke-direct/range {v2 .. v7}, Lk5;-><init>(Lbx2;Ljs;Laq2;Lzp;Lnq2;)V

    .line 1353
    .line 1354
    .line 1355
    goto/16 :goto_6

    .line 1356
    .line 1357
    :pswitch_16
    new-instance v2, Ld6;

    .line 1358
    .line 1359
    iget-object v0, v1, Lh90;->f:Ld72;

    .line 1360
    .line 1361
    invoke-interface {v0}, Ljavax/inject/Provider;->get()Ljava/lang/Object;

    .line 1362
    .line 1363
    .line 1364
    move-result-object v0

    .line 1365
    check-cast v0, Lbx2;

    .line 1366
    .line 1367
    iget-object v1, v6, Ll8;->X:Ljava/lang/Object;

    .line 1368
    .line 1369
    check-cast v1, Ljs;

    .line 1370
    .line 1371
    iget-object v3, v6, Ll8;->Z:Ljava/lang/Object;

    .line 1372
    .line 1373
    check-cast v3, Laq2;

    .line 1374
    .line 1375
    invoke-direct {v2, v1, v3, v0}, Ld6;-><init>(Ljs;Laq2;Lbx2;)V

    .line 1376
    .line 1377
    .line 1378
    goto/16 :goto_6

    .line 1379
    .line 1380
    :pswitch_17
    new-instance v2, Lb6;

    .line 1381
    .line 1382
    iget-object v0, v1, Lh90;->f:Ld72;

    .line 1383
    .line 1384
    invoke-interface {v0}, Ljavax/inject/Provider;->get()Ljava/lang/Object;

    .line 1385
    .line 1386
    .line 1387
    move-result-object v0

    .line 1388
    check-cast v0, Lbx2;

    .line 1389
    .line 1390
    iget-object v1, v6, Ll8;->Z:Ljava/lang/Object;

    .line 1391
    .line 1392
    check-cast v1, Laq2;

    .line 1393
    .line 1394
    iget-object v3, v6, Ll8;->X:Ljava/lang/Object;

    .line 1395
    .line 1396
    check-cast v3, Ljs;

    .line 1397
    .line 1398
    invoke-direct {v2, v3, v1, v0}, Lb6;-><init>(Ljs;Laq2;Lbx2;)V

    .line 1399
    .line 1400
    .line 1401
    goto/16 :goto_6

    .line 1402
    .line 1403
    :pswitch_18
    new-instance v2, Lo5;

    .line 1404
    .line 1405
    iget-object v0, v6, Ll8;->Z:Ljava/lang/Object;

    .line 1406
    .line 1407
    check-cast v0, Laq2;

    .line 1408
    .line 1409
    iget-object v1, v1, Lh90;->f:Ld72;

    .line 1410
    .line 1411
    invoke-interface {v1}, Ljavax/inject/Provider;->get()Ljava/lang/Object;

    .line 1412
    .line 1413
    .line 1414
    move-result-object v1

    .line 1415
    check-cast v1, Lbx2;

    .line 1416
    .line 1417
    invoke-direct {v2, v0, v1}, Lo5;-><init>(Laq2;Lbx2;)V

    .line 1418
    .line 1419
    .line 1420
    goto/16 :goto_6

    .line 1421
    .line 1422
    :pswitch_19
    iget-object v0, v4, Lag;->e:Ljava/lang/Object;

    .line 1423
    .line 1424
    check-cast v0, Lb90;

    .line 1425
    .line 1426
    iget-object v1, v4, Lag;->f:Ljava/lang/Object;

    .line 1427
    .line 1428
    check-cast v1, Lb90;

    .line 1429
    .line 1430
    iget-object v7, v4, Lag;->g:Ljava/lang/Object;

    .line 1431
    .line 1432
    check-cast v7, Lb90;

    .line 1433
    .line 1434
    iget-object v4, v4, Lag;->h:Ljava/lang/Object;

    .line 1435
    .line 1436
    check-cast v4, Lb90;

    .line 1437
    .line 1438
    iget-object v6, v6, Ll8;->X:Ljava/lang/Object;

    .line 1439
    .line 1440
    check-cast v6, Ljs;

    .line 1441
    .line 1442
    invoke-virtual {v0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 1443
    .line 1444
    .line 1445
    invoke-virtual {v1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 1446
    .line 1447
    .line 1448
    invoke-virtual {v7}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 1449
    .line 1450
    .line 1451
    invoke-virtual {v4}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 1452
    .line 1453
    .line 1454
    iget v6, v6, Ljs;->h:I

    .line 1455
    .line 1456
    sget v8, Landroid/os/Build$VERSION;->SDK_INT:I

    .line 1457
    .line 1458
    if-ne v6, v3, :cond_5

    .line 1459
    .line 1460
    const/16 v0, 0x1f

    .line 1461
    .line 1462
    if-lt v8, v0, :cond_4

    .line 1463
    .line 1464
    invoke-virtual {v4}, Lb90;->get()Ljava/lang/Object;

    .line 1465
    .line 1466
    .line 1467
    move-result-object v0

    .line 1468
    move-object v2, v0

    .line 1469
    check-cast v2, Lbz;

    .line 1470
    .line 1471
    goto/16 :goto_6

    .line 1472
    .line 1473
    :cond_4
    const-string v0, "Cannot use Extension sessions below Android S"

    .line 1474
    .line 1475
    invoke-static {v0}, Lyt2;->d(Ljava/lang/String;)V

    .line 1476
    .line 1477
    .line 1478
    goto/16 :goto_6

    .line 1479
    .line 1480
    :cond_5
    const/16 v2, 0x1c

    .line 1481
    .line 1482
    if-lt v8, v2, :cond_6

    .line 1483
    .line 1484
    invoke-virtual {v7}, Lb90;->get()Ljava/lang/Object;

    .line 1485
    .line 1486
    .line 1487
    move-result-object v0

    .line 1488
    move-object v2, v0

    .line 1489
    check-cast v2, Lbz;

    .line 1490
    .line 1491
    goto/16 :goto_6

    .line 1492
    .line 1493
    :cond_6
    if-ne v6, v5, :cond_7

    .line 1494
    .line 1495
    invoke-virtual {v0}, Lb90;->get()Ljava/lang/Object;

    .line 1496
    .line 1497
    .line 1498
    move-result-object v0

    .line 1499
    move-object v2, v0

    .line 1500
    check-cast v2, Lbz;

    .line 1501
    .line 1502
    goto/16 :goto_6

    .line 1503
    .line 1504
    :cond_7
    invoke-virtual {v1}, Lb90;->get()Ljava/lang/Object;

    .line 1505
    .line 1506
    .line 1507
    move-result-object v0

    .line 1508
    move-object v2, v0

    .line 1509
    check-cast v2, Lbz;

    .line 1510
    .line 1511
    goto/16 :goto_6

    .line 1512
    .line 1513
    :pswitch_1a
    iget-object v0, v1, Lh90;->g:Ld72;

    .line 1514
    .line 1515
    iget-object v2, v1, Lh90;->f:Ld72;

    .line 1516
    .line 1517
    invoke-interface {v2}, Ljavax/inject/Provider;->get()Ljava/lang/Object;

    .line 1518
    .line 1519
    .line 1520
    move-result-object v2

    .line 1521
    check-cast v2, Lbx2;

    .line 1522
    .line 1523
    iget-object v3, v6, Ll8;->X:Ljava/lang/Object;

    .line 1524
    .line 1525
    check-cast v3, Ljs;

    .line 1526
    .line 1527
    iget-object v1, v1, Lh90;->d:Ld72;

    .line 1528
    .line 1529
    invoke-interface {v1}, Ljavax/inject/Provider;->get()Ljava/lang/Object;

    .line 1530
    .line 1531
    .line 1532
    move-result-object v1

    .line 1533
    check-cast v1, Lzg1;

    .line 1534
    .line 1535
    invoke-virtual {v0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 1536
    .line 1537
    .line 1538
    invoke-virtual {v2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 1539
    .line 1540
    .line 1541
    invoke-virtual {v1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 1542
    .line 1543
    .line 1544
    new-instance v4, Llo;

    .line 1545
    .line 1546
    iget-object v3, v3, Ljs;->a:Ljava/lang/String;

    .line 1547
    .line 1548
    invoke-direct {v4, v0, v2, v3, v1}, Llo;-><init>(Ljavax/inject/Provider;Lbx2;Ljava/lang/String;Lzg1;)V

    .line 1549
    .line 1550
    .line 1551
    move-object v2, v4

    .line 1552
    goto/16 :goto_6

    .line 1553
    .line 1554
    :pswitch_1b
    iget-object v0, v1, Lh90;->f:Ld72;

    .line 1555
    .line 1556
    invoke-interface {v0}, Ljavax/inject/Provider;->get()Ljava/lang/Object;

    .line 1557
    .line 1558
    .line 1559
    move-result-object v0

    .line 1560
    check-cast v0, Lbx2;

    .line 1561
    .line 1562
    iget-object v1, v1, Lh90;->d:Ld72;

    .line 1563
    .line 1564
    invoke-interface {v1}, Ljavax/inject/Provider;->get()Ljava/lang/Object;

    .line 1565
    .line 1566
    .line 1567
    move-result-object v1

    .line 1568
    check-cast v1, Lzg1;

    .line 1569
    .line 1570
    invoke-virtual {v0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 1571
    .line 1572
    .line 1573
    invoke-virtual {v1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 1574
    .line 1575
    .line 1576
    new-instance v2, Lir2;

    .line 1577
    .line 1578
    invoke-direct {v2, v1}, Lbh1;-><init>(Lzg1;)V

    .line 1579
    .line 1580
    .line 1581
    iget-object v0, v0, Lbx2;->e:Li70;

    .line 1582
    .line 1583
    new-instance v1, Ll70;

    .line 1584
    .line 1585
    const-string v3, "CXCP-Camera2Controller"

    .line 1586
    .line 1587
    invoke-direct {v1, v3}, Ll70;-><init>(Ljava/lang/String;)V

    .line 1588
    .line 1589
    .line 1590
    invoke-static {v0, v1}, Lqy3;->e(Le70;Lg70;)Lg70;

    .line 1591
    .line 1592
    .line 1593
    move-result-object v0

    .line 1594
    invoke-static {v2, v0}, Lqy3;->e(Le70;Lg70;)Lg70;

    .line 1595
    .line 1596
    .line 1597
    move-result-object v0

    .line 1598
    invoke-static {v0}, Lyy3;->a(Lg70;)Ln60;

    .line 1599
    .line 1600
    .line 1601
    move-result-object v2

    .line 1602
    goto/16 :goto_6

    .line 1603
    .line 1604
    :pswitch_1c
    new-instance v3, Lao;

    .line 1605
    .line 1606
    iget-object v0, v6, Ll8;->W:Ljava/lang/Object;

    .line 1607
    .line 1608
    check-cast v0, Lps;

    .line 1609
    .line 1610
    iget-object v2, v6, Ll8;->X:Ljava/lang/Object;

    .line 1611
    .line 1612
    move-object v5, v2

    .line 1613
    check-cast v5, Ljs;

    .line 1614
    .line 1615
    iget-object v2, v4, Lag;->c:Ljava/lang/Object;

    .line 1616
    .line 1617
    check-cast v2, Ld72;

    .line 1618
    .line 1619
    invoke-interface {v2}, Ljavax/inject/Provider;->get()Ljava/lang/Object;

    .line 1620
    .line 1621
    .line 1622
    move-result-object v2

    .line 1623
    check-cast v2, Lp70;

    .line 1624
    .line 1625
    iget-object v7, v1, Lh90;->f:Ld72;

    .line 1626
    .line 1627
    invoke-interface {v7}, Ljavax/inject/Provider;->get()Ljava/lang/Object;

    .line 1628
    .line 1629
    .line 1630
    move-result-object v7

    .line 1631
    check-cast v7, Lbx2;

    .line 1632
    .line 1633
    iget-object v8, v1, Lh90;->o:Ld72;

    .line 1634
    .line 1635
    invoke-interface {v8}, Ljavax/inject/Provider;->get()Ljava/lang/Object;

    .line 1636
    .line 1637
    .line 1638
    move-result-object v8

    .line 1639
    check-cast v8, Lnq2;

    .line 1640
    .line 1641
    iget-object v9, v1, Lh90;->i:Ld72;

    .line 1642
    .line 1643
    invoke-interface {v9}, Ljavax/inject/Provider;->get()Ljava/lang/Object;

    .line 1644
    .line 1645
    .line 1646
    move-result-object v9

    .line 1647
    check-cast v9, Leu2;

    .line 1648
    .line 1649
    iget-object v10, v1, Lh90;->p:Ld72;

    .line 1650
    .line 1651
    invoke-interface {v10}, Ljavax/inject/Provider;->get()Ljava/lang/Object;

    .line 1652
    .line 1653
    .line 1654
    move-result-object v10

    .line 1655
    check-cast v10, Laq;

    .line 1656
    .line 1657
    iget-object v11, v1, Lh90;->v:Ld72;

    .line 1658
    .line 1659
    invoke-interface {v11}, Ljavax/inject/Provider;->get()Ljava/lang/Object;

    .line 1660
    .line 1661
    .line 1662
    move-result-object v11

    .line 1663
    check-cast v11, Ltp;

    .line 1664
    .line 1665
    iget-object v12, v1, Lh90;->q:Ld72;

    .line 1666
    .line 1667
    invoke-interface {v12}, Ljavax/inject/Provider;->get()Ljava/lang/Object;

    .line 1668
    .line 1669
    .line 1670
    move-result-object v12

    .line 1671
    check-cast v12, Leq;

    .line 1672
    .line 1673
    iget-object v13, v4, Lag;->d:Ljava/lang/Object;

    .line 1674
    .line 1675
    check-cast v13, Ld72;

    .line 1676
    .line 1677
    invoke-interface {v13}, Ljavax/inject/Provider;->get()Ljava/lang/Object;

    .line 1678
    .line 1679
    .line 1680
    move-result-object v13

    .line 1681
    check-cast v13, Llo;

    .line 1682
    .line 1683
    iget-object v14, v1, Lh90;->B:Ld72;

    .line 1684
    .line 1685
    invoke-interface {v14}, Ljavax/inject/Provider;->get()Ljava/lang/Object;

    .line 1686
    .line 1687
    .line 1688
    move-result-object v14

    .line 1689
    check-cast v14, Lz40;

    .line 1690
    .line 1691
    iget-object v15, v6, Ll8;->Z:Ljava/lang/Object;

    .line 1692
    .line 1693
    check-cast v15, Laq2;

    .line 1694
    .line 1695
    iget-object v1, v1, Lh90;->A:Ld72;

    .line 1696
    .line 1697
    invoke-interface {v1}, Ljavax/inject/Provider;->get()Ljava/lang/Object;

    .line 1698
    .line 1699
    .line 1700
    move-result-object v1

    .line 1701
    move-object/from16 v16, v1

    .line 1702
    .line 1703
    check-cast v16, Lbw;

    .line 1704
    .line 1705
    iget-object v1, v6, Ll8;->a0:Ljava/lang/Object;

    .line 1706
    .line 1707
    move-object/from16 v17, v1

    .line 1708
    .line 1709
    check-cast v17, Lus2;

    .line 1710
    .line 1711
    iget-object v1, v4, Lag;->i:Ljava/lang/Object;

    .line 1712
    .line 1713
    check-cast v1, Ld72;

    .line 1714
    .line 1715
    invoke-interface {v1}, Ljavax/inject/Provider;->get()Ljava/lang/Object;

    .line 1716
    .line 1717
    .line 1718
    move-result-object v1

    .line 1719
    move-object/from16 v18, v1

    .line 1720
    .line 1721
    check-cast v18, Lbz;

    .line 1722
    .line 1723
    new-instance v1, Lcd0;

    .line 1724
    .line 1725
    iget-object v4, v4, Lag;->b:Ljava/lang/Object;

    .line 1726
    .line 1727
    check-cast v4, Lh90;

    .line 1728
    .line 1729
    move-object/from16 p0, v0

    .line 1730
    .line 1731
    iget-object v0, v4, Lh90;->f:Ld72;

    .line 1732
    .line 1733
    invoke-interface {v0}, Ljavax/inject/Provider;->get()Ljava/lang/Object;

    .line 1734
    .line 1735
    .line 1736
    move-result-object v0

    .line 1737
    check-cast v0, Lbx2;

    .line 1738
    .line 1739
    move-object/from16 v19, v2

    .line 1740
    .line 1741
    iget-object v2, v6, Ll8;->X:Ljava/lang/Object;

    .line 1742
    .line 1743
    check-cast v2, Ljs;

    .line 1744
    .line 1745
    move-object/from16 v20, v3

    .line 1746
    .line 1747
    iget-object v3, v6, Ll8;->Z:Ljava/lang/Object;

    .line 1748
    .line 1749
    check-cast v3, Laq2;

    .line 1750
    .line 1751
    move-object/from16 v21, v5

    .line 1752
    .line 1753
    iget-object v5, v4, Lh90;->p:Ld72;

    .line 1754
    .line 1755
    invoke-interface {v5}, Ljavax/inject/Provider;->get()Ljava/lang/Object;

    .line 1756
    .line 1757
    .line 1758
    move-result-object v5

    .line 1759
    check-cast v5, Laq;

    .line 1760
    .line 1761
    iget-object v4, v4, Lh90;->o:Ld72;

    .line 1762
    .line 1763
    invoke-interface {v4}, Ljavax/inject/Provider;->get()Ljava/lang/Object;

    .line 1764
    .line 1765
    .line 1766
    move-result-object v4

    .line 1767
    check-cast v4, Lnq2;

    .line 1768
    .line 1769
    invoke-virtual {v0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 1770
    .line 1771
    .line 1772
    invoke-virtual {v5}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 1773
    .line 1774
    .line 1775
    invoke-virtual {v4}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 1776
    .line 1777
    .line 1778
    invoke-direct {v1}, Ljava/lang/Object;-><init>()V

    .line 1779
    .line 1780
    .line 1781
    iput-object v0, v1, Lcd0;->W:Ljava/lang/Object;

    .line 1782
    .line 1783
    iput-object v2, v1, Lcd0;->X:Ljava/lang/Object;

    .line 1784
    .line 1785
    iput-object v3, v1, Lcd0;->Y:Ljava/lang/Object;

    .line 1786
    .line 1787
    iput-object v5, v1, Lcd0;->Z:Ljava/lang/Object;

    .line 1788
    .line 1789
    iput-object v4, v1, Lcd0;->a0:Ljava/lang/Object;

    .line 1790
    .line 1791
    iget-object v0, v6, Ll8;->Y:Ljava/lang/Object;

    .line 1792
    .line 1793
    check-cast v0, Lf21;

    .line 1794
    .line 1795
    iget-object v2, v6, Ll8;->b0:Ljava/lang/Object;

    .line 1796
    .line 1797
    check-cast v2, Lkn;

    .line 1798
    .line 1799
    move-object/from16 v4, p0

    .line 1800
    .line 1801
    move-object/from16 v6, v19

    .line 1802
    .line 1803
    move-object/from16 v3, v20

    .line 1804
    .line 1805
    move-object/from16 v5, v21

    .line 1806
    .line 1807
    move-object/from16 v20, v0

    .line 1808
    .line 1809
    move-object/from16 v19, v1

    .line 1810
    .line 1811
    move-object/from16 v21, v2

    .line 1812
    .line 1813
    invoke-direct/range {v3 .. v21}, Lao;-><init>(Lps;Ljs;Lp70;Lbx2;Lnq2;Leu2;Laq;Ltp;Leq;Llo;Lz40;Laq2;Lbw;Lus2;Lbz;Lcd0;Lf21;Lkn;)V

    .line 1814
    .line 1815
    .line 1816
    move-object v2, v3

    .line 1817
    :goto_6
    return-object v2

    .line 1818
    :pswitch_1d
    iget-object v1, v0, Lb90;->Y:Ljava/lang/Object;

    .line 1819
    .line 1820
    check-cast v1, La90;

    .line 1821
    .line 1822
    iget-object v3, v0, Lb90;->Z:Ljava/lang/Object;

    .line 1823
    .line 1824
    check-cast v3, Lc90;

    .line 1825
    .line 1826
    iget-byte v0, v0, Lb90;->X:B

    .line 1827
    .line 1828
    packed-switch v0, :pswitch_data_3

    .line 1829
    .line 1830
    .line 1831
    new-instance v1, Ljava/lang/AssertionError;

    .line 1832
    .line 1833
    invoke-direct {v1, v0}, Ljava/lang/AssertionError;-><init>(I)V

    .line 1834
    .line 1835
    .line 1836
    throw v1

    .line 1837
    :pswitch_1e
    new-instance v2, Lmr;

    .line 1838
    .line 1839
    iget-object v0, v3, Lc90;->f:Ld72;

    .line 1840
    .line 1841
    invoke-interface {v0}, Ljavax/inject/Provider;->get()Ljava/lang/Object;

    .line 1842
    .line 1843
    .line 1844
    move-result-object v0

    .line 1845
    check-cast v0, Lxt;

    .line 1846
    .line 1847
    iget-object v1, v3, Lc90;->p:Ld72;

    .line 1848
    .line 1849
    invoke-interface {v1}, Ljavax/inject/Provider;->get()Ljava/lang/Object;

    .line 1850
    .line 1851
    .line 1852
    move-result-object v1

    .line 1853
    move-object v4, v1

    .line 1854
    check-cast v4, Lnn0;

    .line 1855
    .line 1856
    iget-object v1, v3, Lc90;->r:Ld72;

    .line 1857
    .line 1858
    invoke-interface {v1}, Ljavax/inject/Provider;->get()Ljava/lang/Object;

    .line 1859
    .line 1860
    .line 1861
    move-result-object v1

    .line 1862
    move-object v5, v1

    .line 1863
    check-cast v5, Lzs0;

    .line 1864
    .line 1865
    iget-object v1, v3, Lc90;->s:Ld72;

    .line 1866
    .line 1867
    invoke-interface {v1}, Ljavax/inject/Provider;->get()Ljava/lang/Object;

    .line 1868
    .line 1869
    .line 1870
    move-result-object v1

    .line 1871
    move-object v6, v1

    .line 1872
    check-cast v6, Lhu0;

    .line 1873
    .line 1874
    iget-object v1, v3, Lc90;->t:Ld72;

    .line 1875
    .line 1876
    invoke-interface {v1}, Ljavax/inject/Provider;->get()Ljava/lang/Object;

    .line 1877
    .line 1878
    .line 1879
    move-result-object v1

    .line 1880
    move-object v7, v1

    .line 1881
    check-cast v7, Ldp2;

    .line 1882
    .line 1883
    iget-object v1, v3, Lc90;->q:Ld72;

    .line 1884
    .line 1885
    invoke-interface {v1}, Ljavax/inject/Provider;->get()Ljava/lang/Object;

    .line 1886
    .line 1887
    .line 1888
    move-result-object v1

    .line 1889
    move-object v8, v1

    .line 1890
    check-cast v8, Lly2;

    .line 1891
    .line 1892
    iget-object v1, v3, Lc90;->n:Ld72;

    .line 1893
    .line 1894
    invoke-interface {v1}, Ljavax/inject/Provider;->get()Ljava/lang/Object;

    .line 1895
    .line 1896
    .line 1897
    move-result-object v1

    .line 1898
    move-object v9, v1

    .line 1899
    check-cast v9, Llo1;

    .line 1900
    .line 1901
    iget-object v1, v3, Lc90;->y:Ld72;

    .line 1902
    .line 1903
    invoke-interface {v1}, Ljavax/inject/Provider;->get()Ljava/lang/Object;

    .line 1904
    .line 1905
    .line 1906
    move-result-object v1

    .line 1907
    move-object v10, v1

    .line 1908
    check-cast v10, Lfd3;

    .line 1909
    .line 1910
    iget-object v1, v3, Lc90;->g:Ld72;

    .line 1911
    .line 1912
    invoke-interface {v1}, Ljavax/inject/Provider;->get()Ljava/lang/Object;

    .line 1913
    .line 1914
    .line 1915
    move-result-object v1

    .line 1916
    move-object v11, v1

    .line 1917
    check-cast v11, Lhd3;

    .line 1918
    .line 1919
    iget-object v1, v3, Lc90;->A:Ld72;

    .line 1920
    .line 1921
    invoke-interface {v1}, Ljavax/inject/Provider;->get()Ljava/lang/Object;

    .line 1922
    .line 1923
    .line 1924
    move-result-object v1

    .line 1925
    move-object v12, v1

    .line 1926
    check-cast v12, Ltn;

    .line 1927
    .line 1928
    iget-object v1, v3, Lc90;->K:Ld72;

    .line 1929
    .line 1930
    invoke-interface {v1}, Ljavax/inject/Provider;->get()Ljava/lang/Object;

    .line 1931
    .line 1932
    .line 1933
    move-result-object v1

    .line 1934
    move-object v13, v1

    .line 1935
    check-cast v13, Ls33;

    .line 1936
    .line 1937
    iget-object v1, v3, Lc90;->k:Ld72;

    .line 1938
    .line 1939
    invoke-interface {v1}, Ljavax/inject/Provider;->get()Ljava/lang/Object;

    .line 1940
    .line 1941
    .line 1942
    move-result-object v1

    .line 1943
    move-object v14, v1

    .line 1944
    check-cast v14, Ly33;

    .line 1945
    .line 1946
    iget-object v1, v3, Lc90;->v:Ld72;

    .line 1947
    .line 1948
    invoke-interface {v1}, Ljavax/inject/Provider;->get()Ljava/lang/Object;

    .line 1949
    .line 1950
    .line 1951
    move-result-object v1

    .line 1952
    move-object v15, v1

    .line 1953
    check-cast v15, Lh63;

    .line 1954
    .line 1955
    move-object v3, v0

    .line 1956
    invoke-direct/range {v2 .. v15}, Lmr;-><init>(Lxt;Lnn0;Lzs0;Lhu0;Ldp2;Lly2;Llo1;Lfd3;Lhd3;Ltn;Ls33;Ly33;Lh63;)V

    .line 1957
    .line 1958
    .line 1959
    goto/16 :goto_11

    .line 1960
    .line 1961
    :pswitch_1f
    iget-object v0, v1, La90;->a:Ll8;

    .line 1962
    .line 1963
    iget-object v0, v0, Ll8;->W:Ljava/lang/Object;

    .line 1964
    .line 1965
    move-object v5, v0

    .line 1966
    check-cast v5, Landroid/content/Context;

    .line 1967
    .line 1968
    invoke-static {v5}, Lrv3;->a(Ljava/lang/Object;)V

    .line 1969
    .line 1970
    .line 1971
    iget-object v0, v3, Lc90;->f:Ld72;

    .line 1972
    .line 1973
    invoke-interface {v0}, Ljavax/inject/Provider;->get()Ljava/lang/Object;

    .line 1974
    .line 1975
    .line 1976
    move-result-object v0

    .line 1977
    check-cast v0, Lxt;

    .line 1978
    .line 1979
    iget-object v2, v3, Lc90;->G:Ld72;

    .line 1980
    .line 1981
    invoke-interface {v2}, Ljavax/inject/Provider;->get()Ljava/lang/Object;

    .line 1982
    .line 1983
    .line 1984
    move-result-object v2

    .line 1985
    move-object v7, v2

    .line 1986
    check-cast v7, Ldm0;

    .line 1987
    .line 1988
    iget-object v1, v1, La90;->c:Ld72;

    .line 1989
    .line 1990
    invoke-interface {v1}, Ljavax/inject/Provider;->get()Ljava/lang/Object;

    .line 1991
    .line 1992
    .line 1993
    move-result-object v1

    .line 1994
    move-object v9, v1

    .line 1995
    check-cast v9, Lcq0;

    .line 1996
    .line 1997
    invoke-virtual {v0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 1998
    .line 1999
    .line 2000
    invoke-virtual {v7}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2001
    .line 2002
    .line 2003
    invoke-virtual {v9}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2004
    .line 2005
    .line 2006
    new-instance v4, Lis2;

    .line 2007
    .line 2008
    iget-object v6, v0, Lxt;->b:Lot;

    .line 2009
    .line 2010
    sget-object v8, Ltq0;->m:Lgw1;

    .line 2011
    .line 2012
    invoke-direct/range {v4 .. v9}, Lis2;-><init>(Landroid/content/Context;Lot;Ldm0;Ltq0;Lcq0;)V

    .line 2013
    .line 2014
    .line 2015
    :goto_7
    move-object v2, v4

    .line 2016
    goto/16 :goto_11

    .line 2017
    .line 2018
    :pswitch_20
    new-instance v5, Los;

    .line 2019
    .line 2020
    iget-object v0, v3, Lc90;->x:Ld72;

    .line 2021
    .line 2022
    invoke-interface {v0}, Ljavax/inject/Provider;->get()Ljava/lang/Object;

    .line 2023
    .line 2024
    .line 2025
    move-result-object v0

    .line 2026
    move-object v6, v0

    .line 2027
    check-cast v6, Lpq;

    .line 2028
    .line 2029
    iget-object v0, v3, Lc90;->m:Ld72;

    .line 2030
    .line 2031
    invoke-interface {v0}, Ljavax/inject/Provider;->get()Ljava/lang/Object;

    .line 2032
    .line 2033
    .line 2034
    move-result-object v0

    .line 2035
    move-object v7, v0

    .line 2036
    check-cast v7, Lm30;

    .line 2037
    .line 2038
    iget-object v8, v3, Lc90;->a:Lou0;

    .line 2039
    .line 2040
    invoke-virtual {v8}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2041
    .line 2042
    .line 2043
    iget-object v0, v3, Lc90;->j:Ld72;

    .line 2044
    .line 2045
    invoke-interface {v0}, Ljavax/inject/Provider;->get()Ljava/lang/Object;

    .line 2046
    .line 2047
    .line 2048
    move-result-object v0

    .line 2049
    move-object v9, v0

    .line 2050
    check-cast v9, Lvu;

    .line 2051
    .line 2052
    iget-object v0, v3, Lc90;->g:Ld72;

    .line 2053
    .line 2054
    invoke-interface {v0}, Ljavax/inject/Provider;->get()Ljava/lang/Object;

    .line 2055
    .line 2056
    .line 2057
    move-result-object v0

    .line 2058
    move-object v10, v0

    .line 2059
    check-cast v10, Lhd3;

    .line 2060
    .line 2061
    invoke-virtual {v3}, Lc90;->a()Liw2;

    .line 2062
    .line 2063
    .line 2064
    move-result-object v11

    .line 2065
    iget-object v0, v3, Lc90;->e:Ld72;

    .line 2066
    .line 2067
    invoke-interface {v0}, Ljavax/inject/Provider;->get()Ljava/lang/Object;

    .line 2068
    .line 2069
    .line 2070
    move-result-object v0

    .line 2071
    move-object v12, v0

    .line 2072
    check-cast v12, Lot;

    .line 2073
    .line 2074
    iget-object v0, v1, La90;->a:Ll8;

    .line 2075
    .line 2076
    iget-object v0, v0, Ll8;->b0:Ljava/lang/Object;

    .line 2077
    .line 2078
    move-object v13, v0

    .line 2079
    check-cast v13, Luw;

    .line 2080
    .line 2081
    invoke-static {v13}, Lrv3;->a(Ljava/lang/Object;)V

    .line 2082
    .line 2083
    .line 2084
    iget-object v0, v1, La90;->a:Ll8;

    .line 2085
    .line 2086
    iget-object v0, v0, Ll8;->Z:Ljava/lang/Object;

    .line 2087
    .line 2088
    move-object v14, v0

    .line 2089
    check-cast v14, Lmj3;

    .line 2090
    .line 2091
    invoke-direct/range {v5 .. v14}, Los;-><init>(Lpq;Lm30;Lou0;Lvu;Lhd3;Liw2;Lot;Luw;Lmj3;)V

    .line 2092
    .line 2093
    .line 2094
    :goto_8
    move-object v2, v5

    .line 2095
    goto/16 :goto_11

    .line 2096
    .line 2097
    :pswitch_21
    iget-object v0, v3, Lc90;->a:Lou0;

    .line 2098
    .line 2099
    invoke-virtual {v0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2100
    .line 2101
    .line 2102
    iget-object v2, v0, Lou0;->X:Ljava/lang/String;

    .line 2103
    .line 2104
    invoke-static {v2}, Lrv3;->a(Ljava/lang/Object;)V

    .line 2105
    .line 2106
    .line 2107
    goto/16 :goto_11

    .line 2108
    .line 2109
    :pswitch_22
    iget-object v0, v3, Lc90;->F:Ld72;

    .line 2110
    .line 2111
    invoke-interface {v0}, Ljavax/inject/Provider;->get()Ljava/lang/Object;

    .line 2112
    .line 2113
    .line 2114
    move-result-object v0

    .line 2115
    check-cast v0, Ljava/lang/String;

    .line 2116
    .line 2117
    iget-object v1, v3, Lc90;->j:Ld72;

    .line 2118
    .line 2119
    invoke-interface {v1}, Ljavax/inject/Provider;->get()Ljava/lang/Object;

    .line 2120
    .line 2121
    .line 2122
    move-result-object v1

    .line 2123
    check-cast v1, Lvu;

    .line 2124
    .line 2125
    invoke-virtual {v0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2126
    .line 2127
    .line 2128
    invoke-virtual {v1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2129
    .line 2130
    .line 2131
    new-instance v2, Lem0;

    .line 2132
    .line 2133
    invoke-virtual {v1}, Lvu;->a()Lf82;

    .line 2134
    .line 2135
    .line 2136
    move-result-object v1

    .line 2137
    invoke-direct {v2, v0, v1}, Lem0;-><init>(Ljava/lang/String;Lf82;)V

    .line 2138
    .line 2139
    .line 2140
    goto/16 :goto_11

    .line 2141
    .line 2142
    :pswitch_23
    new-instance v2, Lqr;

    .line 2143
    .line 2144
    iget-object v0, v3, Lc90;->y:Ld72;

    .line 2145
    .line 2146
    invoke-interface {v0}, Ljavax/inject/Provider;->get()Ljava/lang/Object;

    .line 2147
    .line 2148
    .line 2149
    move-result-object v0

    .line 2150
    check-cast v0, Lfd3;

    .line 2151
    .line 2152
    iget-object v1, v3, Lc90;->p:Ld72;

    .line 2153
    .line 2154
    invoke-interface {v1}, Ljavax/inject/Provider;->get()Ljava/lang/Object;

    .line 2155
    .line 2156
    .line 2157
    move-result-object v1

    .line 2158
    check-cast v1, Lnn0;

    .line 2159
    .line 2160
    iget-object v4, v3, Lc90;->q:Ld72;

    .line 2161
    .line 2162
    invoke-interface {v4}, Ljavax/inject/Provider;->get()Ljava/lang/Object;

    .line 2163
    .line 2164
    .line 2165
    move-result-object v4

    .line 2166
    check-cast v4, Lly2;

    .line 2167
    .line 2168
    iget-object v3, v3, Lc90;->n:Ld72;

    .line 2169
    .line 2170
    invoke-interface {v3}, Ljavax/inject/Provider;->get()Ljava/lang/Object;

    .line 2171
    .line 2172
    .line 2173
    move-result-object v3

    .line 2174
    check-cast v3, Llo1;

    .line 2175
    .line 2176
    invoke-direct {v2, v0, v1, v4, v3}, Lqr;-><init>(Lfd3;Lnn0;Lly2;Llo1;)V

    .line 2177
    .line 2178
    .line 2179
    goto/16 :goto_11

    .line 2180
    .line 2181
    :pswitch_24
    new-instance v5, Lbt;

    .line 2182
    .line 2183
    iget-object v0, v3, Lc90;->f:Ld72;

    .line 2184
    .line 2185
    invoke-interface {v0}, Ljavax/inject/Provider;->get()Ljava/lang/Object;

    .line 2186
    .line 2187
    .line 2188
    move-result-object v0

    .line 2189
    move-object v6, v0

    .line 2190
    check-cast v6, Lxt;

    .line 2191
    .line 2192
    iget-object v7, v3, Lc90;->a:Lou0;

    .line 2193
    .line 2194
    invoke-virtual {v7}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2195
    .line 2196
    .line 2197
    iget-object v0, v3, Lc90;->C:Ld72;

    .line 2198
    .line 2199
    invoke-interface {v0}, Ljavax/inject/Provider;->get()Ljava/lang/Object;

    .line 2200
    .line 2201
    .line 2202
    move-result-object v0

    .line 2203
    move-object v8, v0

    .line 2204
    check-cast v8, Lev;

    .line 2205
    .line 2206
    iget-object v0, v3, Lc90;->E:Ld72;

    .line 2207
    .line 2208
    invoke-interface {v0}, Ljavax/inject/Provider;->get()Ljava/lang/Object;

    .line 2209
    .line 2210
    .line 2211
    move-result-object v0

    .line 2212
    move-object v9, v0

    .line 2213
    check-cast v9, Lqr;

    .line 2214
    .line 2215
    iget-object v0, v3, Lc90;->u:Ld72;

    .line 2216
    .line 2217
    invoke-interface {v0}, Ljavax/inject/Provider;->get()Ljava/lang/Object;

    .line 2218
    .line 2219
    .line 2220
    move-result-object v0

    .line 2221
    move-object v10, v0

    .line 2222
    check-cast v10, Law1;

    .line 2223
    .line 2224
    iget-object v0, v3, Lc90;->x:Ld72;

    .line 2225
    .line 2226
    invoke-interface {v0}, Ljavax/inject/Provider;->get()Ljava/lang/Object;

    .line 2227
    .line 2228
    .line 2229
    move-result-object v0

    .line 2230
    move-object v11, v0

    .line 2231
    check-cast v11, Lpq;

    .line 2232
    .line 2233
    iget-object v0, v3, Lc90;->s:Ld72;

    .line 2234
    .line 2235
    invoke-interface {v0}, Ljavax/inject/Provider;->get()Ljava/lang/Object;

    .line 2236
    .line 2237
    .line 2238
    move-result-object v0

    .line 2239
    move-object v12, v0

    .line 2240
    check-cast v12, Lhu0;

    .line 2241
    .line 2242
    iget-object v0, v3, Lc90;->j:Ld72;

    .line 2243
    .line 2244
    invoke-interface {v0}, Ljavax/inject/Provider;->get()Ljava/lang/Object;

    .line 2245
    .line 2246
    .line 2247
    move-result-object v0

    .line 2248
    move-object v13, v0

    .line 2249
    check-cast v13, Lvu;

    .line 2250
    .line 2251
    iget-object v0, v3, Lc90;->G:Ld72;

    .line 2252
    .line 2253
    invoke-interface {v0}, Ljavax/inject/Provider;->get()Ljava/lang/Object;

    .line 2254
    .line 2255
    .line 2256
    move-result-object v0

    .line 2257
    move-object v14, v0

    .line 2258
    check-cast v14, Ldm0;

    .line 2259
    .line 2260
    iget-object v0, v3, Lc90;->i:Ld72;

    .line 2261
    .line 2262
    invoke-interface {v0}, Ljavax/inject/Provider;->get()Ljava/lang/Object;

    .line 2263
    .line 2264
    .line 2265
    move-result-object v0

    .line 2266
    move-object v15, v0

    .line 2267
    check-cast v15, Lup2;

    .line 2268
    .line 2269
    iget-object v0, v3, Lc90;->w:Ld72;

    .line 2270
    .line 2271
    invoke-interface {v0}, Ljavax/inject/Provider;->get()Ljava/lang/Object;

    .line 2272
    .line 2273
    .line 2274
    move-result-object v0

    .line 2275
    move-object/from16 v16, v0

    .line 2276
    .line 2277
    check-cast v16, Lzf1;

    .line 2278
    .line 2279
    iget-object v0, v3, Lc90;->b:Ltk2;

    .line 2280
    .line 2281
    iget-object v1, v3, Lc90;->B:Ld72;

    .line 2282
    .line 2283
    invoke-interface {v1}, Ljavax/inject/Provider;->get()Ljava/lang/Object;

    .line 2284
    .line 2285
    .line 2286
    move-result-object v1

    .line 2287
    move-object/from16 v18, v1

    .line 2288
    .line 2289
    check-cast v18, Lav;

    .line 2290
    .line 2291
    move-object/from16 v17, v0

    .line 2292
    .line 2293
    invoke-direct/range {v5 .. v18}, Lbt;-><init>(Lxt;Lou0;Lev;Lqr;Law1;Lpq;Lhu0;Lvu;Ldm0;Lup2;Lzf1;Ltk2;Lav;)V

    .line 2294
    .line 2295
    .line 2296
    goto/16 :goto_8

    .line 2297
    .line 2298
    :pswitch_25
    new-instance v2, Lav;

    .line 2299
    .line 2300
    invoke-direct {v2}, Lav;-><init>()V

    .line 2301
    .line 2302
    .line 2303
    goto/16 :goto_11

    .line 2304
    .line 2305
    :pswitch_26
    new-instance v2, Lev;

    .line 2306
    .line 2307
    iget-object v0, v3, Lc90;->B:Ld72;

    .line 2308
    .line 2309
    invoke-interface {v0}, Ljavax/inject/Provider;->get()Ljava/lang/Object;

    .line 2310
    .line 2311
    .line 2312
    move-result-object v0

    .line 2313
    check-cast v0, Lav;

    .line 2314
    .line 2315
    invoke-direct {v2, v0}, Lev;-><init>(Lav;)V

    .line 2316
    .line 2317
    .line 2318
    goto/16 :goto_11

    .line 2319
    .line 2320
    :pswitch_27
    new-instance v2, Lun;

    .line 2321
    .line 2322
    invoke-direct {v2}, Lun;-><init>()V

    .line 2323
    .line 2324
    .line 2325
    goto/16 :goto_11

    .line 2326
    .line 2327
    :pswitch_28
    iget-object v0, v3, Lc90;->z:Ld72;

    .line 2328
    .line 2329
    invoke-interface {v0}, Ljavax/inject/Provider;->get()Ljava/lang/Object;

    .line 2330
    .line 2331
    .line 2332
    move-result-object v0

    .line 2333
    check-cast v0, Lun;

    .line 2334
    .line 2335
    iget-object v1, v3, Lc90;->k:Ld72;

    .line 2336
    .line 2337
    invoke-interface {v1}, Ljavax/inject/Provider;->get()Ljava/lang/Object;

    .line 2338
    .line 2339
    .line 2340
    move-result-object v1

    .line 2341
    check-cast v1, Ly33;

    .line 2342
    .line 2343
    iget-object v2, v3, Lc90;->m:Ld72;

    .line 2344
    .line 2345
    invoke-interface {v2}, Ljavax/inject/Provider;->get()Ljava/lang/Object;

    .line 2346
    .line 2347
    .line 2348
    move-result-object v2

    .line 2349
    check-cast v2, Lm30;

    .line 2350
    .line 2351
    invoke-virtual {v0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2352
    .line 2353
    .line 2354
    invoke-virtual {v1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2355
    .line 2356
    .line 2357
    invoke-virtual {v2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2358
    .line 2359
    .line 2360
    new-instance v3, Ltn;

    .line 2361
    .line 2362
    invoke-direct {v3, v0, v1, v2}, Ltn;-><init>(Lun;Ly33;Lm30;)V

    .line 2363
    .line 2364
    .line 2365
    :goto_9
    move-object v2, v3

    .line 2366
    goto/16 :goto_11

    .line 2367
    .line 2368
    :pswitch_29
    new-instance v2, Lpq;

    .line 2369
    .line 2370
    invoke-direct {v2}, Lpq;-><init>()V

    .line 2371
    .line 2372
    .line 2373
    goto/16 :goto_11

    .line 2374
    .line 2375
    :pswitch_2a
    new-instance v2, Lzf1;

    .line 2376
    .line 2377
    invoke-virtual {v1}, La90;->a()Las;

    .line 2378
    .line 2379
    .line 2380
    move-result-object v0

    .line 2381
    invoke-direct {v2, v0}, Lzf1;-><init>(Las;)V

    .line 2382
    .line 2383
    .line 2384
    goto/16 :goto_11

    .line 2385
    .line 2386
    :pswitch_2b
    new-instance v0, Lfd3;

    .line 2387
    .line 2388
    invoke-virtual {v3}, Lc90;->b()Lbd3;

    .line 2389
    .line 2390
    .line 2391
    move-result-object v4

    .line 2392
    invoke-virtual {v1}, La90;->a()Las;

    .line 2393
    .line 2394
    .line 2395
    move-result-object v5

    .line 2396
    iget-object v1, v3, Lc90;->w:Ld72;

    .line 2397
    .line 2398
    invoke-interface {v1}, Ljavax/inject/Provider;->get()Ljava/lang/Object;

    .line 2399
    .line 2400
    .line 2401
    move-result-object v1

    .line 2402
    move-object v6, v1

    .line 2403
    check-cast v6, Lzf1;

    .line 2404
    .line 2405
    iget-object v1, v3, Lc90;->x:Ld72;

    .line 2406
    .line 2407
    invoke-interface {v1}, Ljavax/inject/Provider;->get()Ljava/lang/Object;

    .line 2408
    .line 2409
    .line 2410
    move-result-object v1

    .line 2411
    move-object v7, v1

    .line 2412
    check-cast v7, Lpq;

    .line 2413
    .line 2414
    iget-object v1, v3, Lc90;->k:Ld72;

    .line 2415
    .line 2416
    invoke-interface {v1}, Ljavax/inject/Provider;->get()Ljava/lang/Object;

    .line 2417
    .line 2418
    .line 2419
    move-result-object v1

    .line 2420
    move-object v8, v1

    .line 2421
    check-cast v8, Ly33;

    .line 2422
    .line 2423
    move-object v3, v0

    .line 2424
    invoke-direct/range {v3 .. v8}, Lfd3;-><init>(Lbd3;Las;Lzf1;Lpq;Ly33;)V

    .line 2425
    .line 2426
    .line 2427
    goto :goto_9

    .line 2428
    :pswitch_2c
    new-instance v2, Lh63;

    .line 2429
    .line 2430
    invoke-direct {v2}, Lh63;-><init>()V

    .line 2431
    .line 2432
    .line 2433
    goto/16 :goto_11

    .line 2434
    .line 2435
    :pswitch_2d
    new-instance v2, Law1;

    .line 2436
    .line 2437
    iget-object v0, v3, Lc90;->e:Ld72;

    .line 2438
    .line 2439
    invoke-interface {v0}, Ljavax/inject/Provider;->get()Ljava/lang/Object;

    .line 2440
    .line 2441
    .line 2442
    move-result-object v0

    .line 2443
    check-cast v0, Lot;

    .line 2444
    .line 2445
    iget-object v1, v3, Lc90;->m:Ld72;

    .line 2446
    .line 2447
    invoke-interface {v1}, Ljavax/inject/Provider;->get()Ljava/lang/Object;

    .line 2448
    .line 2449
    .line 2450
    move-result-object v1

    .line 2451
    check-cast v1, Lm30;

    .line 2452
    .line 2453
    invoke-direct {v2, v0, v1}, Law1;-><init>(Lot;Lm30;)V

    .line 2454
    .line 2455
    .line 2456
    goto/16 :goto_11

    .line 2457
    .line 2458
    :pswitch_2e
    new-instance v2, Ldp2;

    .line 2459
    .line 2460
    iget-object v0, v3, Lc90;->r:Ld72;

    .line 2461
    .line 2462
    invoke-interface {v0}, Ljavax/inject/Provider;->get()Ljava/lang/Object;

    .line 2463
    .line 2464
    .line 2465
    move-result-object v0

    .line 2466
    check-cast v0, Lzs0;

    .line 2467
    .line 2468
    iget-object v1, v3, Lc90;->k:Ld72;

    .line 2469
    .line 2470
    invoke-interface {v1}, Ljavax/inject/Provider;->get()Ljava/lang/Object;

    .line 2471
    .line 2472
    .line 2473
    move-result-object v1

    .line 2474
    check-cast v1, Ly33;

    .line 2475
    .line 2476
    invoke-direct {v2, v0, v1}, Ldp2;-><init>(Lzs0;Ly33;)V

    .line 2477
    .line 2478
    .line 2479
    goto/16 :goto_11

    .line 2480
    .line 2481
    :pswitch_2f
    new-instance v0, Lhu0;

    .line 2482
    .line 2483
    iget-object v1, v3, Lc90;->f:Ld72;

    .line 2484
    .line 2485
    invoke-interface {v1}, Ljavax/inject/Provider;->get()Ljava/lang/Object;

    .line 2486
    .line 2487
    .line 2488
    move-result-object v1

    .line 2489
    move-object v4, v1

    .line 2490
    check-cast v4, Lxt;

    .line 2491
    .line 2492
    iget-object v1, v3, Lc90;->j:Ld72;

    .line 2493
    .line 2494
    invoke-interface {v1}, Ljavax/inject/Provider;->get()Ljava/lang/Object;

    .line 2495
    .line 2496
    .line 2497
    move-result-object v1

    .line 2498
    check-cast v1, Lvu;

    .line 2499
    .line 2500
    invoke-virtual {v1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2501
    .line 2502
    .line 2503
    invoke-virtual {v1}, Lvu;->a()Lf82;

    .line 2504
    .line 2505
    .line 2506
    move-result-object v1

    .line 2507
    const-class v2, Landroidx/camera/camera2/compat/quirk/AfRegionFlipHorizontallyQuirk;

    .line 2508
    .line 2509
    invoke-virtual {v1, v2}, Lf82;->a(Ljava/lang/Class;)Z

    .line 2510
    .line 2511
    .line 2512
    move-result v1

    .line 2513
    if-eqz v1, :cond_8

    .line 2514
    .line 2515
    sget-object v1, Lew1;->a0:Lew1;

    .line 2516
    .line 2517
    :goto_a
    move-object v5, v1

    .line 2518
    goto :goto_b

    .line 2519
    :cond_8
    sget-object v1, La24;->a0:La24;

    .line 2520
    .line 2521
    goto :goto_a

    .line 2522
    :goto_b
    iget-object v1, v3, Lc90;->l:Ld72;

    .line 2523
    .line 2524
    invoke-interface {v1}, Ljavax/inject/Provider;->get()Ljava/lang/Object;

    .line 2525
    .line 2526
    .line 2527
    move-result-object v1

    .line 2528
    move-object v6, v1

    .line 2529
    check-cast v6, Loo2;

    .line 2530
    .line 2531
    iget-object v1, v3, Lc90;->k:Ld72;

    .line 2532
    .line 2533
    invoke-interface {v1}, Ljavax/inject/Provider;->get()Ljava/lang/Object;

    .line 2534
    .line 2535
    .line 2536
    move-result-object v1

    .line 2537
    move-object v7, v1

    .line 2538
    check-cast v7, Ly33;

    .line 2539
    .line 2540
    invoke-virtual {v3}, Lc90;->b()Lbd3;

    .line 2541
    .line 2542
    .line 2543
    move-result-object v8

    .line 2544
    move-object v3, v0

    .line 2545
    invoke-direct/range {v3 .. v8}, Lhu0;-><init>(Lxt;Lps1;Loo2;Ly33;Lbd3;)V

    .line 2546
    .line 2547
    .line 2548
    goto/16 :goto_9

    .line 2549
    .line 2550
    :pswitch_30
    new-instance v2, Lly2;

    .line 2551
    .line 2552
    iget-object v0, v3, Lc90;->f:Ld72;

    .line 2553
    .line 2554
    invoke-interface {v0}, Ljavax/inject/Provider;->get()Ljava/lang/Object;

    .line 2555
    .line 2556
    .line 2557
    move-result-object v0

    .line 2558
    check-cast v0, Lxt;

    .line 2559
    .line 2560
    iget-object v1, v3, Lc90;->l:Ld72;

    .line 2561
    .line 2562
    invoke-interface {v1}, Ljavax/inject/Provider;->get()Ljava/lang/Object;

    .line 2563
    .line 2564
    .line 2565
    move-result-object v1

    .line 2566
    check-cast v1, Loo2;

    .line 2567
    .line 2568
    iget-object v3, v3, Lc90;->k:Ld72;

    .line 2569
    .line 2570
    invoke-interface {v3}, Ljavax/inject/Provider;->get()Ljava/lang/Object;

    .line 2571
    .line 2572
    .line 2573
    move-result-object v3

    .line 2574
    check-cast v3, Ly33;

    .line 2575
    .line 2576
    invoke-direct {v2, v0, v1, v3}, Lly2;-><init>(Lxt;Loo2;Ly33;)V

    .line 2577
    .line 2578
    .line 2579
    goto/16 :goto_11

    .line 2580
    .line 2581
    :pswitch_31
    new-instance v4, Lzs0;

    .line 2582
    .line 2583
    iget-object v0, v3, Lc90;->f:Ld72;

    .line 2584
    .line 2585
    invoke-interface {v0}, Ljavax/inject/Provider;->get()Ljava/lang/Object;

    .line 2586
    .line 2587
    .line 2588
    move-result-object v0

    .line 2589
    move-object v5, v0

    .line 2590
    check-cast v5, Lxt;

    .line 2591
    .line 2592
    iget-object v0, v3, Lc90;->l:Ld72;

    .line 2593
    .line 2594
    invoke-interface {v0}, Ljavax/inject/Provider;->get()Ljava/lang/Object;

    .line 2595
    .line 2596
    .line 2597
    move-result-object v0

    .line 2598
    move-object v6, v0

    .line 2599
    check-cast v6, Loo2;

    .line 2600
    .line 2601
    iget-object v0, v3, Lc90;->k:Ld72;

    .line 2602
    .line 2603
    invoke-interface {v0}, Ljavax/inject/Provider;->get()Ljava/lang/Object;

    .line 2604
    .line 2605
    .line 2606
    move-result-object v0

    .line 2607
    move-object v7, v0

    .line 2608
    check-cast v7, Ly33;

    .line 2609
    .line 2610
    iget-object v0, v3, Lc90;->q:Ld72;

    .line 2611
    .line 2612
    invoke-interface {v0}, Ljavax/inject/Provider;->get()Ljava/lang/Object;

    .line 2613
    .line 2614
    .line 2615
    move-result-object v0

    .line 2616
    move-object v8, v0

    .line 2617
    check-cast v8, Lly2;

    .line 2618
    .line 2619
    iget-object v0, v3, Lc90;->j:Ld72;

    .line 2620
    .line 2621
    invoke-interface {v0}, Ljavax/inject/Provider;->get()Ljava/lang/Object;

    .line 2622
    .line 2623
    .line 2624
    move-result-object v0

    .line 2625
    check-cast v0, Lvu;

    .line 2626
    .line 2627
    invoke-virtual {v0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2628
    .line 2629
    .line 2630
    invoke-virtual {v0}, Lvu;->a()Lf82;

    .line 2631
    .line 2632
    .line 2633
    move-result-object v0

    .line 2634
    const-class v1, Landroidx/camera/camera2/compat/quirk/TorchFlashRequiredFor3aUpdateQuirk;

    .line 2635
    .line 2636
    invoke-virtual {v0, v1}, Lf82;->a(Ljava/lang/Class;)Z

    .line 2637
    .line 2638
    .line 2639
    move-result v0

    .line 2640
    if-eqz v0, :cond_9

    .line 2641
    .line 2642
    sget-object v0, Liw1;->c0:Liw1;

    .line 2643
    .line 2644
    :goto_c
    move-object v9, v0

    .line 2645
    goto :goto_d

    .line 2646
    :cond_9
    sget-object v0, Lew1;->b0:Lew1;

    .line 2647
    .line 2648
    goto :goto_c

    .line 2649
    :goto_d
    invoke-direct/range {v4 .. v9}, Lzs0;-><init>(Lxt;Loo2;Ly33;Lly2;La43;)V

    .line 2650
    .line 2651
    .line 2652
    goto/16 :goto_7

    .line 2653
    .line 2654
    :pswitch_32
    new-instance v2, Lpn0;

    .line 2655
    .line 2656
    iget-object v0, v3, Lc90;->f:Ld72;

    .line 2657
    .line 2658
    invoke-interface {v0}, Ljavax/inject/Provider;->get()Ljava/lang/Object;

    .line 2659
    .line 2660
    .line 2661
    move-result-object v0

    .line 2662
    check-cast v0, Lxt;

    .line 2663
    .line 2664
    iget-object v1, v3, Lc90;->k:Ld72;

    .line 2665
    .line 2666
    invoke-interface {v1}, Ljavax/inject/Provider;->get()Ljava/lang/Object;

    .line 2667
    .line 2668
    .line 2669
    move-result-object v1

    .line 2670
    check-cast v1, Ly33;

    .line 2671
    .line 2672
    iget-object v3, v3, Lc90;->m:Ld72;

    .line 2673
    .line 2674
    invoke-interface {v3}, Ljavax/inject/Provider;->get()Ljava/lang/Object;

    .line 2675
    .line 2676
    .line 2677
    move-result-object v3

    .line 2678
    check-cast v3, Lm30;

    .line 2679
    .line 2680
    invoke-direct {v2, v0, v1, v3}, Lpn0;-><init>(Lxt;Ly33;Lm30;)V

    .line 2681
    .line 2682
    .line 2683
    goto/16 :goto_11

    .line 2684
    .line 2685
    :pswitch_33
    new-instance v2, Lnn0;

    .line 2686
    .line 2687
    iget-object v0, v3, Lc90;->o:Ld72;

    .line 2688
    .line 2689
    invoke-interface {v0}, Ljavax/inject/Provider;->get()Ljava/lang/Object;

    .line 2690
    .line 2691
    .line 2692
    move-result-object v0

    .line 2693
    check-cast v0, Lpn0;

    .line 2694
    .line 2695
    invoke-direct {v2, v0}, Lnn0;-><init>(Lpn0;)V

    .line 2696
    .line 2697
    .line 2698
    goto/16 :goto_11

    .line 2699
    .line 2700
    :pswitch_34
    new-instance v2, Lm30;

    .line 2701
    .line 2702
    invoke-direct {v2}, Lm30;-><init>()V

    .line 2703
    .line 2704
    .line 2705
    goto/16 :goto_11

    .line 2706
    .line 2707
    :pswitch_35
    iget-object v0, v3, Lc90;->a:Lou0;

    .line 2708
    .line 2709
    invoke-virtual {v0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2710
    .line 2711
    .line 2712
    iget-object v1, v1, La90;->a:Ll8;

    .line 2713
    .line 2714
    iget-object v1, v1, Ll8;->X:Ljava/lang/Object;

    .line 2715
    .line 2716
    check-cast v1, Lzd;

    .line 2717
    .line 2718
    invoke-static {v1}, Lrv3;->a(Ljava/lang/Object;)V

    .line 2719
    .line 2720
    .line 2721
    iget-object v1, v1, Lzd;->a:Ljava/util/concurrent/Executor;

    .line 2722
    .line 2723
    invoke-virtual {v1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2724
    .line 2725
    .line 2726
    invoke-static {v1}, Ll04;->b(Ljava/util/concurrent/Executor;)Li70;

    .line 2727
    .line 2728
    .line 2729
    move-result-object v2

    .line 2730
    invoke-static {}, Lby3;->a()Lir2;

    .line 2731
    .line 2732
    .line 2733
    move-result-object v3

    .line 2734
    invoke-static {v3, v2}, Lqy3;->e(Le70;Lg70;)Lg70;

    .line 2735
    .line 2736
    .line 2737
    move-result-object v3

    .line 2738
    new-instance v4, Ll70;

    .line 2739
    .line 2740
    iget-object v0, v0, Lou0;->X:Ljava/lang/String;

    .line 2741
    .line 2742
    const-string v5, "CXCP-UseCase-"

    .line 2743
    .line 2744
    invoke-static {v5, v0}, Lo50;->o(Ljava/lang/String;Ljava/lang/String;)Ljava/lang/String;

    .line 2745
    .line 2746
    .line 2747
    move-result-object v0

    .line 2748
    invoke-direct {v4, v0}, Ll70;-><init>(Ljava/lang/String;)V

    .line 2749
    .line 2750
    .line 2751
    invoke-interface {v3, v4}, Lg70;->E(Lg70;)Lg70;

    .line 2752
    .line 2753
    .line 2754
    move-result-object v0

    .line 2755
    invoke-static {v0}, Lyy3;->a(Lg70;)Ln60;

    .line 2756
    .line 2757
    .line 2758
    move-result-object v0

    .line 2759
    new-instance v3, Ly33;

    .line 2760
    .line 2761
    invoke-direct {v3, v0, v1, v2}, Ly33;-><init>(Ln60;Ljava/util/concurrent/Executor;Li70;)V

    .line 2762
    .line 2763
    .line 2764
    goto/16 :goto_9

    .line 2765
    .line 2766
    :pswitch_36
    iget-object v0, v3, Lc90;->e:Ld72;

    .line 2767
    .line 2768
    invoke-interface {v0}, Ljavax/inject/Provider;->get()Ljava/lang/Object;

    .line 2769
    .line 2770
    .line 2771
    move-result-object v0

    .line 2772
    check-cast v0, Lot;

    .line 2773
    .line 2774
    if-eqz v0, :cond_e

    .line 2775
    .line 2776
    sget-object v1, Landroid/hardware/camera2/CameraCharacteristics;->SCALER_STREAM_CONFIGURATION_MAP:Landroid/hardware/camera2/CameraCharacteristics$Key;

    .line 2777
    .line 2778
    invoke-virtual {v1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2779
    .line 2780
    .line 2781
    check-cast v0, Lio;

    .line 2782
    .line 2783
    invoke-virtual {v0, v1}, Lio;->i(Landroid/hardware/camera2/CameraCharacteristics$Key;)Ljava/lang/Object;

    .line 2784
    .line 2785
    .line 2786
    move-result-object v0

    .line 2787
    move-object v2, v0

    .line 2788
    check-cast v2, Landroid/hardware/camera2/params/StreamConfigurationMap;

    .line 2789
    .line 2790
    goto/16 :goto_11

    .line 2791
    .line 2792
    :pswitch_37
    new-instance v2, Lup2;

    .line 2793
    .line 2794
    iget-object v0, v3, Lc90;->h:Ld72;

    .line 2795
    .line 2796
    invoke-interface {v0}, Ljavax/inject/Provider;->get()Ljava/lang/Object;

    .line 2797
    .line 2798
    .line 2799
    move-result-object v0

    .line 2800
    check-cast v0, Landroid/hardware/camera2/params/StreamConfigurationMap;

    .line 2801
    .line 2802
    iget-object v1, v3, Lc90;->e:Ld72;

    .line 2803
    .line 2804
    invoke-interface {v1}, Ljavax/inject/Provider;->get()Ljava/lang/Object;

    .line 2805
    .line 2806
    .line 2807
    move-result-object v1

    .line 2808
    check-cast v1, Lot;

    .line 2809
    .line 2810
    invoke-direct {v2, v0, v1}, Lup2;-><init>(Landroid/hardware/camera2/params/StreamConfigurationMap;Lot;)V

    .line 2811
    .line 2812
    .line 2813
    goto/16 :goto_11

    .line 2814
    .line 2815
    :pswitch_38
    new-instance v2, Lvu;

    .line 2816
    .line 2817
    iget-object v0, v3, Lc90;->e:Ld72;

    .line 2818
    .line 2819
    invoke-interface {v0}, Ljavax/inject/Provider;->get()Ljava/lang/Object;

    .line 2820
    .line 2821
    .line 2822
    move-result-object v0

    .line 2823
    check-cast v0, Lot;

    .line 2824
    .line 2825
    iget-object v1, v3, Lc90;->i:Ld72;

    .line 2826
    .line 2827
    invoke-interface {v1}, Ljavax/inject/Provider;->get()Ljava/lang/Object;

    .line 2828
    .line 2829
    .line 2830
    move-result-object v1

    .line 2831
    check-cast v1, Lup2;

    .line 2832
    .line 2833
    invoke-direct {v2, v0, v1}, Lvu;-><init>(Lot;Lup2;)V

    .line 2834
    .line 2835
    .line 2836
    goto/16 :goto_11

    .line 2837
    .line 2838
    :pswitch_39
    new-instance v2, Loo2;

    .line 2839
    .line 2840
    iget-object v0, v3, Lc90;->f:Ld72;

    .line 2841
    .line 2842
    invoke-interface {v0}, Ljavax/inject/Provider;->get()Ljava/lang/Object;

    .line 2843
    .line 2844
    .line 2845
    move-result-object v0

    .line 2846
    check-cast v0, Lxt;

    .line 2847
    .line 2848
    iget-object v1, v3, Lc90;->j:Ld72;

    .line 2849
    .line 2850
    invoke-interface {v1}, Ljavax/inject/Provider;->get()Ljava/lang/Object;

    .line 2851
    .line 2852
    .line 2853
    move-result-object v1

    .line 2854
    check-cast v1, Lvu;

    .line 2855
    .line 2856
    invoke-virtual {v1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2857
    .line 2858
    .line 2859
    invoke-virtual {v1}, Lvu;->a()Lf82;

    .line 2860
    .line 2861
    .line 2862
    move-result-object v1

    .line 2863
    const-class v4, Landroidx/camera/camera2/compat/quirk/ImageCaptureFailWithAutoFlashQuirk;

    .line 2864
    .line 2865
    invoke-virtual {v1, v4}, Lf82;->a(Ljava/lang/Class;)Z

    .line 2866
    .line 2867
    .line 2868
    move-result v1

    .line 2869
    const-class v4, Landroidx/camera/camera2/compat/quirk/CrashWhenTakingPhotoWithAutoFlashAEModeQuirk;

    .line 2870
    .line 2871
    invoke-static {}, Lxe0;->a()Lf82;

    .line 2872
    .line 2873
    .line 2874
    move-result-object v5

    .line 2875
    invoke-virtual {v5, v4}, Lf82;->b(Ljava/lang/Class;)Lb82;

    .line 2876
    .line 2877
    .line 2878
    move-result-object v4

    .line 2879
    if-nez v4, :cond_a

    .line 2880
    .line 2881
    if-eqz v1, :cond_b

    .line 2882
    .line 2883
    :cond_a
    sget-object v1, La24;->X:La24;

    .line 2884
    .line 2885
    goto :goto_e

    .line 2886
    :cond_b
    sget-object v1, Lgw1;->b0:Lgw1;

    .line 2887
    .line 2888
    :goto_e
    iget-object v3, v3, Lc90;->k:Ld72;

    .line 2889
    .line 2890
    invoke-interface {v3}, Ljavax/inject/Provider;->get()Ljava/lang/Object;

    .line 2891
    .line 2892
    .line 2893
    move-result-object v3

    .line 2894
    check-cast v3, Ly33;

    .line 2895
    .line 2896
    invoke-direct {v2, v0, v1, v3}, Loo2;-><init>(Lxt;Lkd;Ly33;)V

    .line 2897
    .line 2898
    .line 2899
    goto/16 :goto_11

    .line 2900
    .line 2901
    :pswitch_3a
    new-instance v2, Llo1;

    .line 2902
    .line 2903
    iget-object v0, v3, Lc90;->e:Ld72;

    .line 2904
    .line 2905
    invoke-interface {v0}, Ljavax/inject/Provider;->get()Ljava/lang/Object;

    .line 2906
    .line 2907
    .line 2908
    move-result-object v0

    .line 2909
    check-cast v0, Lot;

    .line 2910
    .line 2911
    iget-object v1, v3, Lc90;->l:Ld72;

    .line 2912
    .line 2913
    invoke-interface {v1}, Ljavax/inject/Provider;->get()Ljava/lang/Object;

    .line 2914
    .line 2915
    .line 2916
    move-result-object v1

    .line 2917
    check-cast v1, Loo2;

    .line 2918
    .line 2919
    iget-object v4, v3, Lc90;->k:Ld72;

    .line 2920
    .line 2921
    invoke-interface {v4}, Ljavax/inject/Provider;->get()Ljava/lang/Object;

    .line 2922
    .line 2923
    .line 2924
    move-result-object v4

    .line 2925
    check-cast v4, Ly33;

    .line 2926
    .line 2927
    iget-object v3, v3, Lc90;->m:Ld72;

    .line 2928
    .line 2929
    invoke-interface {v3}, Ljavax/inject/Provider;->get()Ljava/lang/Object;

    .line 2930
    .line 2931
    .line 2932
    move-result-object v3

    .line 2933
    check-cast v3, Lm30;

    .line 2934
    .line 2935
    invoke-direct {v2, v0, v1, v4, v3}, Llo1;-><init>(Lot;Loo2;Ly33;Lm30;)V

    .line 2936
    .line 2937
    .line 2938
    goto/16 :goto_11

    .line 2939
    .line 2940
    :pswitch_3b
    iget-object v0, v1, La90;->a:Ll8;

    .line 2941
    .line 2942
    iget-object v0, v0, Ll8;->Y:Ljava/lang/Object;

    .line 2943
    .line 2944
    check-cast v0, Lyt;

    .line 2945
    .line 2946
    invoke-static {v0}, Lrv3;->a(Ljava/lang/Object;)V

    .line 2947
    .line 2948
    .line 2949
    iget-object v1, v3, Lc90;->a:Lou0;

    .line 2950
    .line 2951
    invoke-virtual {v1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2952
    .line 2953
    .line 2954
    const-string v3, "CXCP"

    .line 2955
    .line 2956
    :try_start_1
    invoke-virtual {v0}, Lyt;->b()Las;

    .line 2957
    .line 2958
    .line 2959
    move-result-object v0

    .line 2960
    iget-object v1, v1, Lou0;->X:Ljava/lang/String;

    .line 2961
    .line 2962
    invoke-virtual {v0, v1}, Las;->b(Ljava/lang/String;)Lot;

    .line 2963
    .line 2964
    .line 2965
    move-result-object v2
    :try_end_1
    .catch Lug0; {:try_start_1 .. :try_end_1} :catch_0

    .line 2966
    goto/16 :goto_11

    .line 2967
    .line 2968
    :catch_0
    invoke-static {}, Lzi3;->g()Z

    .line 2969
    .line 2970
    .line 2971
    move-result v0

    .line 2972
    if-eqz v0, :cond_e

    .line 2973
    .line 2974
    const-string v0, "Failed to inject camera metadata: Do Not Disturb mode is on."

    .line 2975
    .line 2976
    invoke-static {v3, v0}, Landroid/util/Log;->e(Ljava/lang/String;Ljava/lang/String;)I

    .line 2977
    .line 2978
    .line 2979
    goto/16 :goto_11

    .line 2980
    .line 2981
    :pswitch_3c
    new-instance v2, Lxt;

    .line 2982
    .line 2983
    iget-object v0, v3, Lc90;->a:Lou0;

    .line 2984
    .line 2985
    invoke-virtual {v0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2986
    .line 2987
    .line 2988
    iget-object v1, v3, Lc90;->e:Ld72;

    .line 2989
    .line 2990
    invoke-interface {v1}, Ljavax/inject/Provider;->get()Ljava/lang/Object;

    .line 2991
    .line 2992
    .line 2993
    move-result-object v1

    .line 2994
    check-cast v1, Lot;

    .line 2995
    .line 2996
    invoke-direct {v2, v0, v1}, Lxt;-><init>(Lou0;Lot;)V

    .line 2997
    .line 2998
    .line 2999
    goto/16 :goto_11

    .line 3000
    .line 3001
    :pswitch_3d
    iget-object v0, v3, Lc90;->f:Ld72;

    .line 3002
    .line 3003
    invoke-interface {v0}, Ljavax/inject/Provider;->get()Ljava/lang/Object;

    .line 3004
    .line 3005
    .line 3006
    move-result-object v0

    .line 3007
    check-cast v0, Lxt;

    .line 3008
    .line 3009
    invoke-virtual {v0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 3010
    .line 3011
    .line 3012
    new-instance v2, Lid3;

    .line 3013
    .line 3014
    invoke-direct {v2, v0}, Lid3;-><init>(Lxt;)V

    .line 3015
    .line 3016
    .line 3017
    goto/16 :goto_11

    .line 3018
    .line 3019
    :pswitch_3e
    new-instance v2, Ld90;

    .line 3020
    .line 3021
    invoke-direct {v2, v1, v3}, Ld90;-><init>(La90;Lc90;)V

    .line 3022
    .line 3023
    .line 3024
    goto/16 :goto_11

    .line 3025
    .line 3026
    :pswitch_3f
    new-instance v0, Ls33;

    .line 3027
    .line 3028
    iget-object v2, v1, La90;->a:Ll8;

    .line 3029
    .line 3030
    iget-object v1, v1, La90;->a:Ll8;

    .line 3031
    .line 3032
    iget-object v2, v2, Ll8;->Y:Ljava/lang/Object;

    .line 3033
    .line 3034
    check-cast v2, Lyt;

    .line 3035
    .line 3036
    invoke-static {v2}, Lrv3;->a(Ljava/lang/Object;)V

    .line 3037
    .line 3038
    .line 3039
    iget-object v6, v1, Ll8;->a0:Ljava/lang/Object;

    .line 3040
    .line 3041
    check-cast v6, Lvr;

    .line 3042
    .line 3043
    invoke-static {v6}, Lrv3;->a(Ljava/lang/Object;)V

    .line 3044
    .line 3045
    .line 3046
    iget-object v7, v3, Lc90;->d:Lb90;

    .line 3047
    .line 3048
    iget-object v8, v3, Lc90;->g:Ld72;

    .line 3049
    .line 3050
    invoke-interface {v8}, Ljavax/inject/Provider;->get()Ljava/lang/Object;

    .line 3051
    .line 3052
    .line 3053
    move-result-object v8

    .line 3054
    check-cast v8, Lhd3;

    .line 3055
    .line 3056
    iget-object v9, v3, Lc90;->n:Ld72;

    .line 3057
    .line 3058
    invoke-interface {v9}, Ljavax/inject/Provider;->get()Ljava/lang/Object;

    .line 3059
    .line 3060
    .line 3061
    move-result-object v9

    .line 3062
    check-cast v9, Llo1;

    .line 3063
    .line 3064
    new-instance v10, Lg31;

    .line 3065
    .line 3066
    invoke-direct {v10, v5}, Lg31;-><init>(B)V

    .line 3067
    .line 3068
    .line 3069
    iget-object v11, v3, Lc90;->p:Ld72;

    .line 3070
    .line 3071
    invoke-interface {v11}, Ljavax/inject/Provider;->get()Ljava/lang/Object;

    .line 3072
    .line 3073
    .line 3074
    move-result-object v11

    .line 3075
    invoke-virtual {v10, v11}, Lg31;->a(Ljava/lang/Object;)V

    .line 3076
    .line 3077
    .line 3078
    iget-object v11, v3, Lc90;->r:Ld72;

    .line 3079
    .line 3080
    invoke-interface {v11}, Ljavax/inject/Provider;->get()Ljava/lang/Object;

    .line 3081
    .line 3082
    .line 3083
    move-result-object v11

    .line 3084
    invoke-virtual {v10, v11}, Lg31;->a(Ljava/lang/Object;)V

    .line 3085
    .line 3086
    .line 3087
    iget-object v11, v3, Lc90;->s:Ld72;

    .line 3088
    .line 3089
    invoke-interface {v11}, Ljavax/inject/Provider;->get()Ljava/lang/Object;

    .line 3090
    .line 3091
    .line 3092
    move-result-object v11

    .line 3093
    invoke-virtual {v10, v11}, Lg31;->a(Ljava/lang/Object;)V

    .line 3094
    .line 3095
    .line 3096
    iget-object v11, v3, Lc90;->l:Ld72;

    .line 3097
    .line 3098
    invoke-interface {v11}, Ljavax/inject/Provider;->get()Ljava/lang/Object;

    .line 3099
    .line 3100
    .line 3101
    move-result-object v11

    .line 3102
    invoke-virtual {v10, v11}, Lg31;->a(Ljava/lang/Object;)V

    .line 3103
    .line 3104
    .line 3105
    iget-object v11, v3, Lc90;->t:Ld72;

    .line 3106
    .line 3107
    invoke-interface {v11}, Ljavax/inject/Provider;->get()Ljava/lang/Object;

    .line 3108
    .line 3109
    .line 3110
    move-result-object v11

    .line 3111
    invoke-virtual {v10, v11}, Lg31;->a(Ljava/lang/Object;)V

    .line 3112
    .line 3113
    .line 3114
    iget-object v11, v3, Lc90;->q:Ld72;

    .line 3115
    .line 3116
    invoke-interface {v11}, Ljavax/inject/Provider;->get()Ljava/lang/Object;

    .line 3117
    .line 3118
    .line 3119
    move-result-object v11

    .line 3120
    invoke-virtual {v10, v11}, Lg31;->a(Ljava/lang/Object;)V

    .line 3121
    .line 3122
    .line 3123
    iget-object v11, v3, Lc90;->n:Ld72;

    .line 3124
    .line 3125
    invoke-interface {v11}, Ljavax/inject/Provider;->get()Ljava/lang/Object;

    .line 3126
    .line 3127
    .line 3128
    move-result-object v11

    .line 3129
    invoke-virtual {v10, v11}, Lg31;->a(Ljava/lang/Object;)V

    .line 3130
    .line 3131
    .line 3132
    iget-object v11, v3, Lc90;->u:Ld72;

    .line 3133
    .line 3134
    invoke-interface {v11}, Ljavax/inject/Provider;->get()Ljava/lang/Object;

    .line 3135
    .line 3136
    .line 3137
    move-result-object v11

    .line 3138
    invoke-virtual {v10, v11}, Lg31;->a(Ljava/lang/Object;)V

    .line 3139
    .line 3140
    .line 3141
    iget-object v11, v3, Lc90;->v:Ld72;

    .line 3142
    .line 3143
    invoke-interface {v11}, Ljavax/inject/Provider;->get()Ljava/lang/Object;

    .line 3144
    .line 3145
    .line 3146
    move-result-object v11

    .line 3147
    invoke-virtual {v10, v11}, Lg31;->a(Ljava/lang/Object;)V

    .line 3148
    .line 3149
    .line 3150
    iget-object v11, v3, Lc90;->y:Ld72;

    .line 3151
    .line 3152
    invoke-interface {v11}, Ljavax/inject/Provider;->get()Ljava/lang/Object;

    .line 3153
    .line 3154
    .line 3155
    move-result-object v11

    .line 3156
    invoke-virtual {v10, v11}, Lg31;->a(Ljava/lang/Object;)V

    .line 3157
    .line 3158
    .line 3159
    iget-object v10, v10, Lg31;->a:Ljava/util/ArrayList;

    .line 3160
    .line 3161
    invoke-virtual {v10}, Ljava/util/ArrayList;->isEmpty()Z

    .line 3162
    .line 3163
    .line 3164
    move-result v11

    .line 3165
    if-eqz v11, :cond_c

    .line 3166
    .line 3167
    sget-object v4, Ljava/util/Collections;->EMPTY_SET:Ljava/util/Set;

    .line 3168
    .line 3169
    :goto_f
    move-object v10, v4

    .line 3170
    goto :goto_10

    .line 3171
    :cond_c
    invoke-virtual {v10}, Ljava/util/ArrayList;->size()I

    .line 3172
    .line 3173
    .line 3174
    move-result v11

    .line 3175
    if-ne v11, v5, :cond_d

    .line 3176
    .line 3177
    invoke-virtual {v10, v4}, Ljava/util/ArrayList;->get(I)Ljava/lang/Object;

    .line 3178
    .line 3179
    .line 3180
    move-result-object v4

    .line 3181
    invoke-static {v4}, Ljava/util/Collections;->singleton(Ljava/lang/Object;)Ljava/util/Set;

    .line 3182
    .line 3183
    .line 3184
    move-result-object v4

    .line 3185
    goto :goto_f

    .line 3186
    :cond_d
    new-instance v4, Ljava/util/HashSet;

    .line 3187
    .line 3188
    invoke-direct {v4, v10}, Ljava/util/HashSet;-><init>(Ljava/util/Collection;)V

    .line 3189
    .line 3190
    .line 3191
    invoke-static {v4}, Ljava/util/Collections;->unmodifiableSet(Ljava/util/Set;)Ljava/util/Set;

    .line 3192
    .line 3193
    .line 3194
    move-result-object v4

    .line 3195
    goto :goto_f

    .line 3196
    :goto_10
    iget-object v4, v3, Lc90;->A:Ld72;

    .line 3197
    .line 3198
    invoke-interface {v4}, Ljavax/inject/Provider;->get()Ljava/lang/Object;

    .line 3199
    .line 3200
    .line 3201
    move-result-object v4

    .line 3202
    move-object v11, v4

    .line 3203
    check-cast v11, Ltn;

    .line 3204
    .line 3205
    iget-object v4, v3, Lc90;->C:Ld72;

    .line 3206
    .line 3207
    invoke-interface {v4}, Ljavax/inject/Provider;->get()Ljava/lang/Object;

    .line 3208
    .line 3209
    .line 3210
    move-result-object v4

    .line 3211
    move-object v12, v4

    .line 3212
    check-cast v12, Lev;

    .line 3213
    .line 3214
    iget-object v13, v3, Lc90;->D:Leo2;

    .line 3215
    .line 3216
    iget-object v14, v3, Lc90;->k:Ld72;

    .line 3217
    .line 3218
    iget-object v15, v3, Lc90;->H:Ld72;

    .line 3219
    .line 3220
    iget-object v4, v3, Lc90;->G:Ld72;

    .line 3221
    .line 3222
    invoke-interface {v4}, Ljavax/inject/Provider;->get()Ljava/lang/Object;

    .line 3223
    .line 3224
    .line 3225
    move-result-object v4

    .line 3226
    move-object/from16 v16, v4

    .line 3227
    .line 3228
    check-cast v16, Ldm0;

    .line 3229
    .line 3230
    iget-object v4, v3, Lc90;->f:Ld72;

    .line 3231
    .line 3232
    invoke-interface {v4}, Ljavax/inject/Provider;->get()Ljava/lang/Object;

    .line 3233
    .line 3234
    .line 3235
    move-result-object v4

    .line 3236
    move-object/from16 v17, v4

    .line 3237
    .line 3238
    check-cast v17, Lxt;

    .line 3239
    .line 3240
    iget-object v4, v1, Ll8;->b0:Ljava/lang/Object;

    .line 3241
    .line 3242
    move-object/from16 v18, v4

    .line 3243
    .line 3244
    check-cast v18, Luw;

    .line 3245
    .line 3246
    invoke-static/range {v18 .. v18}, Lrv3;->a(Ljava/lang/Object;)V

    .line 3247
    .line 3248
    .line 3249
    iget-object v4, v3, Lc90;->I:Ld72;

    .line 3250
    .line 3251
    invoke-interface {v4}, Ljavax/inject/Provider;->get()Ljava/lang/Object;

    .line 3252
    .line 3253
    .line 3254
    move-result-object v4

    .line 3255
    move-object/from16 v19, v4

    .line 3256
    .line 3257
    check-cast v19, Los;

    .line 3258
    .line 3259
    iget-object v3, v3, Lc90;->J:Ld72;

    .line 3260
    .line 3261
    invoke-interface {v3}, Ljavax/inject/Provider;->get()Ljava/lang/Object;

    .line 3262
    .line 3263
    .line 3264
    move-result-object v3

    .line 3265
    move-object/from16 v20, v3

    .line 3266
    .line 3267
    check-cast v20, Lis2;

    .line 3268
    .line 3269
    iget-object v3, v1, Ll8;->W:Ljava/lang/Object;

    .line 3270
    .line 3271
    move-object/from16 v21, v3

    .line 3272
    .line 3273
    check-cast v21, Landroid/content/Context;

    .line 3274
    .line 3275
    invoke-static/range {v21 .. v21}, Lrv3;->a(Ljava/lang/Object;)V

    .line 3276
    .line 3277
    .line 3278
    iget-object v1, v1, Ll8;->W:Ljava/lang/Object;

    .line 3279
    .line 3280
    check-cast v1, Landroid/content/Context;

    .line 3281
    .line 3282
    invoke-static {v1}, Lrv3;->a(Ljava/lang/Object;)V

    .line 3283
    .line 3284
    .line 3285
    sget-object v3, Lkg0;->h:Lhw1;

    .line 3286
    .line 3287
    invoke-virtual {v3, v1}, Lhw1;->e(Landroid/content/Context;)Lkg0;

    .line 3288
    .line 3289
    .line 3290
    move-result-object v22

    .line 3291
    move-object v4, v0

    .line 3292
    move-object v5, v2

    .line 3293
    invoke-direct/range {v4 .. v22}, Ls33;-><init>(Lyt;Lvr;Lb90;Lhd3;Llo1;Ljava/util/Set;Ltn;Lev;Leo2;Ljavax/inject/Provider;Ljavax/inject/Provider;Ldm0;Lxt;Luw;Los;Lis2;Landroid/content/Context;Lkg0;)V

    .line 3294
    .line 3295
    .line 3296
    goto/16 :goto_7

    .line 3297
    .line 3298
    :pswitch_40
    new-instance v5, Ljt;

    .line 3299
    .line 3300
    iget-object v6, v3, Lc90;->a:Lou0;

    .line 3301
    .line 3302
    invoke-virtual {v6}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 3303
    .line 3304
    .line 3305
    iget-object v0, v3, Lc90;->K:Ld72;

    .line 3306
    .line 3307
    invoke-interface {v0}, Ljavax/inject/Provider;->get()Ljava/lang/Object;

    .line 3308
    .line 3309
    .line 3310
    move-result-object v0

    .line 3311
    move-object v7, v0

    .line 3312
    check-cast v7, Ls33;

    .line 3313
    .line 3314
    iget-object v0, v3, Lc90;->H:Ld72;

    .line 3315
    .line 3316
    invoke-interface {v0}, Ljavax/inject/Provider;->get()Ljava/lang/Object;

    .line 3317
    .line 3318
    .line 3319
    move-result-object v0

    .line 3320
    move-object v8, v0

    .line 3321
    check-cast v8, Ldt;

    .line 3322
    .line 3323
    iget-object v0, v3, Lc90;->L:Ld72;

    .line 3324
    .line 3325
    invoke-interface {v0}, Ljavax/inject/Provider;->get()Ljava/lang/Object;

    .line 3326
    .line 3327
    .line 3328
    move-result-object v0

    .line 3329
    move-object v9, v0

    .line 3330
    check-cast v9, Lpr;

    .line 3331
    .line 3332
    iget-object v0, v3, Lc90;->k:Ld72;

    .line 3333
    .line 3334
    invoke-interface {v0}, Ljavax/inject/Provider;->get()Ljava/lang/Object;

    .line 3335
    .line 3336
    .line 3337
    move-result-object v0

    .line 3338
    move-object v10, v0

    .line 3339
    check-cast v10, Ly33;

    .line 3340
    .line 3341
    iget-object v0, v3, Lc90;->C:Ld72;

    .line 3342
    .line 3343
    invoke-interface {v0}, Ljavax/inject/Provider;->get()Ljava/lang/Object;

    .line 3344
    .line 3345
    .line 3346
    move-result-object v0

    .line 3347
    move-object v11, v0

    .line 3348
    check-cast v11, Lev;

    .line 3349
    .line 3350
    invoke-direct/range {v5 .. v11}, Ljt;-><init>(Lou0;Ls33;Ldt;Lpr;Ly33;Lev;)V

    .line 3351
    .line 3352
    .line 3353
    goto/16 :goto_8

    .line 3354
    .line 3355
    :cond_e
    :goto_11
    return-object v2

    .line 3356
    nop

    .line 3357
    :pswitch_data_0
    .packed-switch 0x0
        :pswitch_1d
        :pswitch_14
    .end packed-switch

    .line 3358
    .line 3359
    .line 3360
    .line 3361
    .line 3362
    .line 3363
    .line 3364
    .line 3365
    :pswitch_data_1
    .packed-switch 0x0
        :pswitch_13
        :pswitch_12
        :pswitch_11
        :pswitch_10
        :pswitch_f
        :pswitch_e
        :pswitch_d
        :pswitch_c
        :pswitch_b
        :pswitch_a
        :pswitch_9
        :pswitch_8
        :pswitch_7
        :pswitch_6
        :pswitch_5
        :pswitch_4
        :pswitch_3
        :pswitch_2
        :pswitch_1
        :pswitch_0
    .end packed-switch

    .line 3366
    .line 3367
    .line 3368
    .line 3369
    .line 3370
    .line 3371
    .line 3372
    .line 3373
    .line 3374
    .line 3375
    .line 3376
    .line 3377
    .line 3378
    .line 3379
    .line 3380
    .line 3381
    .line 3382
    .line 3383
    .line 3384
    .line 3385
    .line 3386
    .line 3387
    .line 3388
    .line 3389
    .line 3390
    .line 3391
    .line 3392
    .line 3393
    .line 3394
    .line 3395
    .line 3396
    .line 3397
    .line 3398
    .line 3399
    .line 3400
    .line 3401
    .line 3402
    .line 3403
    .line 3404
    .line 3405
    .line 3406
    .line 3407
    .line 3408
    .line 3409
    :pswitch_data_2
    .packed-switch 0x0
        :pswitch_1c
        :pswitch_1b
        :pswitch_1a
        :pswitch_19
        :pswitch_18
        :pswitch_17
        :pswitch_16
        :pswitch_15
    .end packed-switch

    .line 3410
    .line 3411
    .line 3412
    .line 3413
    .line 3414
    .line 3415
    .line 3416
    .line 3417
    .line 3418
    .line 3419
    .line 3420
    .line 3421
    .line 3422
    .line 3423
    .line 3424
    .line 3425
    .line 3426
    .line 3427
    .line 3428
    .line 3429
    :pswitch_data_3
    .packed-switch 0x0
        :pswitch_40
        :pswitch_3f
        :pswitch_3e
        :pswitch_3d
        :pswitch_3c
        :pswitch_3b
        :pswitch_3a
        :pswitch_39
        :pswitch_38
        :pswitch_37
        :pswitch_36
        :pswitch_35
        :pswitch_34
        :pswitch_33
        :pswitch_32
        :pswitch_31
        :pswitch_30
        :pswitch_2f
        :pswitch_2e
        :pswitch_2d
        :pswitch_2c
        :pswitch_2b
        :pswitch_2a
        :pswitch_29
        :pswitch_28
        :pswitch_27
        :pswitch_26
        :pswitch_25
        :pswitch_24
        :pswitch_23
        :pswitch_22
        :pswitch_21
        :pswitch_20
        :pswitch_1f
        :pswitch_1e
    .end packed-switch
.end method
