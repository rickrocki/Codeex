.class public final synthetic Lb70;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Ldn;
.implements Lhd1;
.implements Lcz1;
.implements Lcom/facebook/react/bridge/UIManagerProvider;
.implements Lnz0;
.implements Lzb1;
.implements Leb1;
.implements Ly32;
.implements Lmb;
.implements Lcom/facebook/react/modules/core/PermissionListener;
.implements Lty1;
.implements Lcom/facebook/react/devsupport/inspector/TracingStateListener;
.implements Lbt2;


# instance fields
.field public final synthetic W:B

.field public final synthetic X:Ljava/lang/Object;


# direct methods
.method public synthetic constructor <init>(Ljava/lang/Object;B)V
    .locals 0

    .line 1
    iput-byte p2, p0, Lb70;->W:B

    .line 2
    .line 3
    iput-object p1, p0, Lb70;->X:Ljava/lang/Object;

    .line 4
    .line 5
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 6
    .line 7
    .line 8
    return-void
.end method


# virtual methods
.method public final a(Lvf;)V
    .locals 0

    .line 1
    iget-object p0, p0, Lb70;->X:Ljava/lang/Object;

    .line 2
    .line 3
    check-cast p0, Ldc2;

    .line 4
    .line 5
    iput-object p1, p0, Ldc2;->x:Lvf;

    .line 6
    .line 7
    return-void
.end method

.method public final apply(Ljava/lang/Object;)Ljava/lang/Object;
    .locals 2

    .line 1
    iget-byte v0, p0, Lb70;->W:B

    .line 2
    .line 3
    iget-object p0, p0, Lb70;->X:Ljava/lang/Object;

    .line 4
    .line 5
    packed-switch v0, :pswitch_data_0

    .line 6
    .line 7
    .line 8
    check-cast p0, Lzk1;

    .line 9
    .line 10
    invoke-virtual {p0, p1}, Lzk1;->invoke(Ljava/lang/Object;)Ljava/lang/Object;

    .line 11
    .line 12
    .line 13
    move-result-object p0

    .line 14
    check-cast p0, Ljava/lang/Void;

    .line 15
    .line 16
    return-object p0

    .line 17
    :pswitch_0
    check-cast p0, Lbm0;

    .line 18
    .line 19
    check-cast p1, Ljava/lang/Long;

    .line 20
    .line 21
    invoke-virtual {p1}, Ljava/lang/Long;->longValue()J

    .line 22
    .line 23
    .line 24
    move-result-wide v0

    .line 25
    invoke-virtual {p0, v0, v1}, Lbm0;->p(J)J

    .line 26
    .line 27
    .line 28
    move-result-wide p0

    .line 29
    invoke-static {p0, p1}, Ljava/lang/Long;->valueOf(J)Ljava/lang/Long;

    .line 30
    .line 31
    .line 32
    move-result-object p0

    .line 33
    return-object p0

    .line 34
    nop

    .line 35
    :pswitch_data_0
    .packed-switch 0x6
        :pswitch_0
    .end packed-switch
.end method

.method public final apply(Ljava/lang/Object;)Lom1;
    .locals 0

    iget-object p0, p0, Lb70;->X:Ljava/lang/Object;

    check-cast p0, Lj;

    .line 35
    invoke-virtual {p0, p1}, Lj;->invoke(Ljava/lang/Object;)Ljava/lang/Object;

    move-result-object p0

    check-cast p0, Lom1;

    return-object p0
.end method

.method public final apply(Ljava/lang/Object;)Z
    .locals 0

    iget-object p0, p0, Lb70;->X:Ljava/lang/Object;

    check-cast p0, Landroid/net/Uri;

    check-cast p1, Lqm;

    .line 36
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 37
    invoke-interface {p1, p0}, Lqm;->a(Landroid/net/Uri;)Z

    move-result p0

    return p0
.end method

.method public final b(Lid1;)V
    .locals 7

    .line 1
    iget-byte v0, p0, Lb70;->W:B

    .line 2
    .line 3
    const/4 v1, 0x1

    .line 4
    iget-object p0, p0, Lb70;->X:Ljava/lang/Object;

    .line 5
    .line 6
    packed-switch v0, :pswitch_data_0

    .line 7
    .line 8
    .line 9
    check-cast p0, Lgs1;

    .line 10
    .line 11
    iget-object v0, p0, Lgs1;->W:Ljava/lang/Object;

    .line 12
    .line 13
    monitor-enter v0

    .line 14
    :try_start_0
    iget v2, p0, Lgs1;->Y:I

    .line 15
    .line 16
    add-int/2addr v2, v1

    .line 17
    iput v2, p0, Lgs1;->Y:I

    .line 18
    .line 19
    monitor-exit v0
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    .line 20
    invoke-virtual {p0, p1}, Lgs1;->h(Lid1;)V

    .line 21
    .line 22
    .line 23
    return-void

    .line 24
    :goto_0
    :try_start_1
    monitor-exit v0
    :try_end_1
    .catchall {:try_start_1 .. :try_end_1} :catchall_0

    .line 25
    throw p0

    .line 26
    :catchall_0
    move-exception p0

    .line 27
    goto :goto_0

    .line 28
    :pswitch_0
    check-cast p0, Ll8;

    .line 29
    .line 30
    const-string v0, "Failed to acquire latest image"

    .line 31
    .line 32
    const-string v2, "OnImageAvailableListener: mCurrentRequest ID = "

    .line 33
    .line 34
    const/4 v3, 0x2

    .line 35
    :try_start_2
    invoke-interface {p1}, Lid1;->e()Lcd1;

    .line 36
    .line 37
    .line 38
    move-result-object p1

    .line 39
    const-string v4, "CaptureNode"

    .line 40
    .line 41
    new-instance v5, Ljava/lang/StringBuilder;

    .line 42
    .line 43
    invoke-direct {v5, v2}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 44
    .line 45
    .line 46
    iget-object v2, p0, Ll8;->W:Ljava/lang/Object;

    .line 47
    .line 48
    check-cast v2, Lf62;

    .line 49
    .line 50
    const/4 v6, 0x0

    .line 51
    if-nez v2, :cond_0

    .line 52
    .line 53
    move-object v2, v6

    .line 54
    goto :goto_1

    .line 55
    :cond_0
    iget v2, v2, Lf62;->a:I

    .line 56
    .line 57
    invoke-static {v2}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 58
    .line 59
    .line 60
    move-result-object v2

    .line 61
    :goto_1
    invoke-virtual {v5, v2}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 62
    .line 63
    .line 64
    const-string v2, ", image.isNull = "

    .line 65
    .line 66
    invoke-virtual {v5, v2}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 67
    .line 68
    .line 69
    if-eqz p1, :cond_1

    .line 70
    .line 71
    const/4 v1, 0x0

    .line 72
    :cond_1
    invoke-virtual {v5, v1}, Ljava/lang/StringBuilder;->append(Z)Ljava/lang/StringBuilder;

    .line 73
    .line 74
    .line 75
    invoke-virtual {v5}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 76
    .line 77
    .line 78
    move-result-object v1

    .line 79
    invoke-static {v4, v1}, Lzi3;->a(Ljava/lang/String;Ljava/lang/String;)V

    .line 80
    .line 81
    .line 82
    if-eqz p1, :cond_2

    .line 83
    .line 84
    invoke-virtual {p0, p1}, Ll8;->j(Lcd1;)V

    .line 85
    .line 86
    .line 87
    goto :goto_2

    .line 88
    :cond_2
    iget-object p1, p0, Ll8;->W:Ljava/lang/Object;

    .line 89
    .line 90
    check-cast p1, Lf62;

    .line 91
    .line 92
    if-eqz p1, :cond_3

    .line 93
    .line 94
    iget p1, p1, Lf62;->a:I

    .line 95
    .line 96
    new-instance v1, Lcc1;

    .line 97
    .line 98
    invoke-direct {v1, v0, v3, v6}, Lcc1;-><init>(Ljava/lang/String;ILjava/lang/Throwable;)V

    .line 99
    .line 100
    .line 101
    new-instance v2, Lxf;

    .line 102
    .line 103
    invoke-direct {v2, p1, v1}, Lxf;-><init>(ILcc1;)V

    .line 104
    .line 105
    .line 106
    invoke-virtual {p0, v2}, Ll8;->l(Lxf;)V
    :try_end_2
    .catch Ljava/lang/IllegalStateException; {:try_start_2 .. :try_end_2} :catch_0

    .line 107
    .line 108
    .line 109
    goto :goto_2

    .line 110
    :catch_0
    move-exception p1

    .line 111
    iget-object v1, p0, Ll8;->W:Ljava/lang/Object;

    .line 112
    .line 113
    check-cast v1, Lf62;

    .line 114
    .line 115
    if-eqz v1, :cond_3

    .line 116
    .line 117
    iget v1, v1, Lf62;->a:I

    .line 118
    .line 119
    new-instance v2, Lcc1;

    .line 120
    .line 121
    invoke-direct {v2, v0, v3, p1}, Lcc1;-><init>(Ljava/lang/String;ILjava/lang/Throwable;)V

    .line 122
    .line 123
    .line 124
    new-instance p1, Lxf;

    .line 125
    .line 126
    invoke-direct {p1, v1, v2}, Lxf;-><init>(ILcc1;)V

    .line 127
    .line 128
    .line 129
    invoke-virtual {p0, p1}, Ll8;->l(Lxf;)V

    .line 130
    .line 131
    .line 132
    :cond_3
    :goto_2
    return-void

    .line 133
    :pswitch_data_0
    .packed-switch 0x3
        :pswitch_0
    .end packed-switch
.end method

.method public final c()V
    .locals 1

    .line 1
    iget-object p0, p0, Lb70;->X:Ljava/lang/Object;

    .line 2
    .line 3
    check-cast p0, Lp30;

    .line 4
    .line 5
    sget-object v0, Ln13;->a:Ln13;

    .line 6
    .line 7
    invoke-virtual {p0, v0}, Loh1;->T(Ljava/lang/Object;)Z

    .line 8
    .line 9
    .line 10
    return-void
.end method

.method public final createUIManager(Lcom/facebook/react/bridge/ReactApplicationContext;)Lcom/facebook/react/bridge/UIManager;
    .locals 0

    .line 1
    iget-object p0, p0, Lb70;->X:Ljava/lang/Object;

    .line 2
    .line 3
    check-cast p0, Lcom/facebook/react/defaults/DefaultReactNativeHost;

    .line 4
    .line 5
    invoke-static {p0, p1}, Lcom/facebook/react/defaults/DefaultReactNativeHost;->c(Lcom/facebook/react/defaults/DefaultReactNativeHost;Lcom/facebook/react/bridge/ReactApplicationContext;)Lcom/facebook/react/bridge/UIManager;

    .line 6
    .line 7
    .line 8
    move-result-object p0

    .line 9
    return-object p0
.end method

.method public final d(Leo2;ILandroid/os/Bundle;)Z
    .locals 6

    .line 1
    iget-object p0, p0, Lb70;->X:Ljava/lang/Object;

    .line 2
    .line 3
    check-cast p0, Lo8;

    .line 4
    .line 5
    sget v0, Landroid/os/Build$VERSION;->SDK_INT:I

    .line 6
    .line 7
    const/16 v1, 0x19

    .line 8
    .line 9
    const/4 v2, 0x0

    .line 10
    const/4 v3, 0x1

    .line 11
    if-lt v0, v1, :cond_1

    .line 12
    .line 13
    and-int/2addr p2, v3

    .line 14
    if-eqz p2, :cond_1

    .line 15
    .line 16
    :try_start_0
    iget-object p2, p1, Leo2;->X:Ljava/lang/Object;

    .line 17
    .line 18
    check-cast p2, Laf1;

    .line 19
    .line 20
    invoke-interface {p2}, Laf1;->l()V
    :try_end_0
    .catch Ljava/lang/Exception; {:try_start_0 .. :try_end_0} :catch_0

    .line 21
    .line 22
    .line 23
    iget-object p2, p1, Leo2;->X:Ljava/lang/Object;

    .line 24
    .line 25
    check-cast p2, Laf1;

    .line 26
    .line 27
    invoke-interface {p2}, Laf1;->r()Ljava/lang/Object;

    .line 28
    .line 29
    .line 30
    move-result-object p2

    .line 31
    check-cast p2, Landroid/os/Parcelable;

    .line 32
    .line 33
    if-nez p3, :cond_0

    .line 34
    .line 35
    new-instance p3, Landroid/os/Bundle;

    .line 36
    .line 37
    invoke-direct {p3}, Landroid/os/Bundle;-><init>()V

    .line 38
    .line 39
    .line 40
    goto :goto_0

    .line 41
    :cond_0
    new-instance v1, Landroid/os/Bundle;

    .line 42
    .line 43
    invoke-direct {v1, p3}, Landroid/os/Bundle;-><init>(Landroid/os/Bundle;)V

    .line 44
    .line 45
    .line 46
    move-object p3, v1

    .line 47
    :goto_0
    const-string v1, "androidx.core.view.extra.INPUT_CONTENT_INFO"

    .line 48
    .line 49
    invoke-virtual {p3, v1, p2}, Landroid/os/Bundle;->putParcelable(Ljava/lang/String;Landroid/os/Parcelable;)V

    .line 50
    .line 51
    .line 52
    goto :goto_1

    .line 53
    :catch_0
    move-exception p0

    .line 54
    const-string p1, "InputConnectionCompat"

    .line 55
    .line 56
    const-string p2, "Can\'t insert content from IME; requestPermission() failed"

    .line 57
    .line 58
    invoke-static {p1, p2, p0}, Landroid/util/Log;->w(Ljava/lang/String;Ljava/lang/String;Ljava/lang/Throwable;)I

    .line 59
    .line 60
    .line 61
    return v2

    .line 62
    :cond_1
    :goto_1
    new-instance p2, Landroid/content/ClipData;

    .line 63
    .line 64
    iget-object p1, p1, Leo2;->X:Ljava/lang/Object;

    .line 65
    .line 66
    check-cast p1, Laf1;

    .line 67
    .line 68
    invoke-interface {p1}, Laf1;->getDescription()Landroid/content/ClipDescription;

    .line 69
    .line 70
    .line 71
    move-result-object v1

    .line 72
    new-instance v4, Landroid/content/ClipData$Item;

    .line 73
    .line 74
    invoke-interface {p1}, Laf1;->j()Landroid/net/Uri;

    .line 75
    .line 76
    .line 77
    move-result-object v5

    .line 78
    invoke-direct {v4, v5}, Landroid/content/ClipData$Item;-><init>(Landroid/net/Uri;)V

    .line 79
    .line 80
    .line 81
    invoke-direct {p2, v1, v4}, Landroid/content/ClipData;-><init>(Landroid/content/ClipDescription;Landroid/content/ClipData$Item;)V

    .line 82
    .line 83
    .line 84
    const/16 v1, 0x1f

    .line 85
    .line 86
    const/4 v4, 0x2

    .line 87
    if-lt v0, v1, :cond_2

    .line 88
    .line 89
    new-instance v0, Le60;

    .line 90
    .line 91
    invoke-direct {v0, p2, v4}, Le60;-><init>(Landroid/content/ClipData;I)V

    .line 92
    .line 93
    .line 94
    goto :goto_2

    .line 95
    :cond_2
    new-instance v0, Lg60;

    .line 96
    .line 97
    invoke-direct {v0}, Lg60;-><init>()V

    .line 98
    .line 99
    .line 100
    iput-object p2, v0, Lg60;->b:Landroid/content/ClipData;

    .line 101
    .line 102
    iput-byte v4, v0, Lg60;->c:B

    .line 103
    .line 104
    :goto_2
    invoke-interface {p1}, Laf1;->m()Landroid/net/Uri;

    .line 105
    .line 106
    .line 107
    move-result-object p1

    .line 108
    invoke-interface {v0, p1}, Lf60;->b(Landroid/net/Uri;)V

    .line 109
    .line 110
    .line 111
    invoke-interface {v0, p3}, Lf60;->setExtras(Landroid/os/Bundle;)V

    .line 112
    .line 113
    .line 114
    invoke-interface {v0}, Lf60;->build()Lj60;

    .line 115
    .line 116
    .line 117
    move-result-object p1

    .line 118
    invoke-static {p0, p1}, Lu63;->k(Landroid/view/View;Lj60;)Lj60;

    .line 119
    .line 120
    .line 121
    move-result-object p0

    .line 122
    if-nez p0, :cond_3

    .line 123
    .line 124
    return v3

    .line 125
    :cond_3
    return v2
.end method

.method public final g(Lad1;)V
    .locals 0

    .line 1
    iget-object p0, p0, Lb70;->X:Ljava/lang/Object;

    .line 2
    .line 3
    check-cast p0, Leb1;

    .line 4
    .line 5
    invoke-interface {p0, p1}, Leb1;->g(Lad1;)V

    .line 6
    .line 7
    .line 8
    return-void
.end method

.method public final l(Landroid/view/View;Lhb3;)Lhb3;
    .locals 1

    .line 1
    iget-byte v0, p0, Lb70;->W:B

    .line 2
    .line 3
    iget-object p0, p0, Lb70;->X:Ljava/lang/Object;

    .line 4
    .line 5
    packed-switch v0, :pswitch_data_0

    .line 6
    .line 7
    .line 8
    check-cast p0, Lcom/facebook/react/views/safeareaview/ReactSafeAreaView;

    .line 9
    .line 10
    invoke-static {p0, p1, p2}, Lcom/facebook/react/views/safeareaview/ReactSafeAreaView;->a(Lcom/facebook/react/views/safeareaview/ReactSafeAreaView;Landroid/view/View;Lhb3;)Lhb3;

    .line 11
    .line 12
    .line 13
    move-result-object p0

    .line 14
    return-object p0

    .line 15
    :pswitch_0
    check-cast p0, Lcom/dsh/mobile/MediaPlayerActivity;

    .line 16
    .line 17
    invoke-static {p0, p1, p2}, Lcom/dsh/mobile/MediaPlayerActivity;->n(Lcom/dsh/mobile/MediaPlayerActivity;Landroid/view/View;Lhb3;)Lhb3;

    .line 18
    .line 19
    .line 20
    move-result-object p0

    .line 21
    return-object p0

    .line 22
    :pswitch_1
    check-cast p0, Ld30;

    .line 23
    .line 24
    invoke-static {p0, p1, p2}, Lcom/facebook/react/devsupport/LogBoxDialog;->a(Ld30;Landroid/view/View;Lhb3;)Lhb3;

    .line 25
    .line 26
    .line 27
    move-result-object p0

    .line 28
    return-object p0

    .line 29
    :pswitch_data_0
    .packed-switch 0x15
        :pswitch_1
        :pswitch_0
    .end packed-switch
.end method

.method public final onComplete(Ljv2;)V
    .locals 1

    .line 1
    iget-byte v0, p0, Lb70;->W:B

    .line 2
    .line 3
    iget-object p0, p0, Lb70;->X:Ljava/lang/Object;

    .line 4
    .line 5
    sparse-switch v0, :sswitch_data_0

    .line 6
    .line 7
    .line 8
    check-cast p0, Lcom/reactnativegooglesignin/RNGoogleSigninModule;

    .line 9
    .line 10
    invoke-static {p0, p1}, Lcom/reactnativegooglesignin/RNGoogleSigninModule;->c(Lcom/reactnativegooglesignin/RNGoogleSigninModule;Ljv2;)V

    .line 11
    .line 12
    .line 13
    return-void

    .line 14
    :sswitch_0
    check-cast p0, Lcd1;

    .line 15
    .line 16
    invoke-static {p0, p1}, Lcom/dsh/mobile/QrScanActivity;->d(Lcd1;Ljv2;)V

    .line 17
    .line 18
    .line 19
    return-void

    .line 20
    :sswitch_1
    check-cast p0, Lcom/facebook/react/bridge/Promise;

    .line 21
    .line 22
    invoke-static {p0, p1}, Lcom/dsh/mobile/DSHGoogleAuthModule;->b(Lcom/facebook/react/bridge/Promise;Ljv2;)V

    .line 23
    .line 24
    .line 25
    return-void

    .line 26
    nop

    .line 27
    :sswitch_data_0
    .sparse-switch
        0x4 -> :sswitch_1
        0x18 -> :sswitch_0
    .end sparse-switch
.end method

.method public final onRequestPermissionsResult(I[Ljava/lang/String;[I)Z
    .locals 1

    .line 1
    iget-byte v0, p0, Lb70;->W:B

    .line 2
    .line 3
    iget-object p0, p0, Lb70;->X:Ljava/lang/Object;

    .line 4
    .line 5
    packed-switch v0, :pswitch_data_0

    .line 6
    .line 7
    .line 8
    check-cast p0, Lcom/reactnativecommunity/webview/RNCWebChromeClient;

    .line 9
    .line 10
    invoke-static {p0, p1, p2, p3}, Lcom/reactnativecommunity/webview/RNCWebChromeClient;->a(Lcom/reactnativecommunity/webview/RNCWebChromeClient;I[Ljava/lang/String;[I)Z

    .line 11
    .line 12
    .line 13
    move-result p0

    .line 14
    return p0

    .line 15
    :pswitch_0
    check-cast p0, Ljava/lang/Runnable;

    .line 16
    .line 17
    invoke-static {p0, p1, p2, p3}, Lcom/facebook/react/devsupport/LocalNetworkPermissionUtil;->a(Ljava/lang/Runnable;I[Ljava/lang/String;[I)Z

    .line 18
    .line 19
    .line 20
    move-result p0

    .line 21
    return p0

    .line 22
    nop

    .line 23
    :pswitch_data_0
    .packed-switch 0x14
        :pswitch_0
    .end packed-switch
.end method

.method public final onStateChanged(Lcom/facebook/react/devsupport/inspector/TracingState;Z)V
    .locals 0

    .line 1
    iget-object p0, p0, Lb70;->X:Ljava/lang/Object;

    .line 2
    .line 3
    check-cast p0, Lcom/facebook/react/devsupport/perfmonitor/PerfMonitorUpdateListener;

    .line 4
    .line 5
    invoke-static {p0, p1, p2}, Lcom/facebook/react/runtime/ReactHostInspectorTarget;->d(Lcom/facebook/react/devsupport/perfmonitor/PerfMonitorUpdateListener;Lcom/facebook/react/devsupport/inspector/TracingState;Z)V

    .line 6
    .line 7
    .line 8
    return-void
.end method

.method public final s(Lcn;)Ljava/lang/Object;
    .locals 8

    .line 1
    iget-byte v0, p0, Lb70;->W:B

    .line 2
    .line 3
    const/4 v1, 0x0

    .line 4
    iget-object p0, p0, Lb70;->X:Ljava/lang/Object;

    .line 5
    .line 6
    sparse-switch v0, :sswitch_data_0

    .line 7
    .line 8
    .line 9
    check-cast p0, Lag3;

    .line 10
    .line 11
    invoke-static {}, Lso1;->a()Ljava/util/concurrent/ScheduledExecutorService;

    .line 12
    .line 13
    .line 14
    move-result-object v0

    .line 15
    new-instance v1, Lpl0;

    .line 16
    .line 17
    const/16 v2, 0x12

    .line 18
    .line 19
    invoke-direct {v1, p0, p1, v2}, Lpl0;-><init>(Ljava/lang/Object;Ljava/lang/Object;B)V

    .line 20
    .line 21
    .line 22
    check-cast v0, Ly21;

    .line 23
    .line 24
    invoke-virtual {v0, v1}, Ly21;->execute(Ljava/lang/Runnable;)V

    .line 25
    .line 26
    .line 27
    new-instance p1, Ljava/lang/StringBuilder;

    .line 28
    .line 29
    invoke-direct {p1}, Ljava/lang/StringBuilder;-><init>()V

    .line 30
    .line 31
    .line 32
    invoke-virtual {p1, p0}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 33
    .line 34
    .line 35
    const-string p0, " [fetch@"

    .line 36
    .line 37
    invoke-virtual {p1, p0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 38
    .line 39
    .line 40
    invoke-static {}, Landroid/os/SystemClock;->uptimeMillis()J

    .line 41
    .line 42
    .line 43
    move-result-wide v0

    .line 44
    invoke-virtual {p1, v0, v1}, Ljava/lang/StringBuilder;->append(J)Ljava/lang/StringBuilder;

    .line 45
    .line 46
    .line 47
    const-string p0, "]"

    .line 48
    .line 49
    invoke-virtual {p1, p0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 50
    .line 51
    .line 52
    invoke-virtual {p1}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 53
    .line 54
    .line 55
    move-result-object p0

    .line 56
    return-object p0

    .line 57
    :sswitch_0
    check-cast p0, Lru;

    .line 58
    .line 59
    invoke-interface {p0}, Lru;->a()Ljava/util/ArrayList;

    .line 60
    .line 61
    .line 62
    move-result-object v0

    .line 63
    invoke-virtual {v0}, Ljava/util/ArrayList;->isEmpty()Z

    .line 64
    .line 65
    .line 66
    move-result v2

    .line 67
    if-nez v2, :cond_1

    .line 68
    .line 69
    invoke-virtual {v0}, Ljava/util/ArrayList;->size()I

    .line 70
    .line 71
    .line 72
    move-result v2

    .line 73
    :cond_0
    if-ge v1, v2, :cond_1

    .line 74
    .line 75
    invoke-virtual {v0, v1}, Ljava/util/ArrayList;->get(I)Ljava/lang/Object;

    .line 76
    .line 77
    .line 78
    move-result-object v3

    .line 79
    add-int/lit8 v1, v1, 0x1

    .line 80
    .line 81
    check-cast v3, Lzs;

    .line 82
    .line 83
    invoke-virtual {v3}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 84
    .line 85
    .line 86
    check-cast v3, Ldt;

    .line 87
    .line 88
    invoke-interface {v3}, Ldt;->j0()Ljava/util/Set;

    .line 89
    .line 90
    .line 91
    move-result-object v3

    .line 92
    invoke-virtual {v3}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 93
    .line 94
    .line 95
    invoke-interface {v3}, Ljava/util/Collection;->isEmpty()Z

    .line 96
    .line 97
    .line 98
    move-result v3

    .line 99
    if-nez v3, :cond_0

    .line 100
    .line 101
    sget-object v0, Lxp0;->W:Lxp0;

    .line 102
    .line 103
    goto :goto_0

    .line 104
    :cond_1
    sget-object v0, Lxp0;->X:Lxp0;

    .line 105
    .line 106
    :goto_0
    sget-object v1, Lyp0;->c:Ljava/lang/Object;

    .line 107
    .line 108
    monitor-enter v1

    .line 109
    :try_start_0
    sget-object v2, Lyp0;->e:Lyp0;

    .line 110
    .line 111
    if-nez v2, :cond_2

    .line 112
    .line 113
    new-instance v2, Lyp0;

    .line 114
    .line 115
    invoke-direct {v2, v0, p0}, Lyp0;-><init>(Lxp0;Lru;)V

    .line 116
    .line 117
    .line 118
    sput-object v2, Lyp0;->e:Lyp0;
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    .line 119
    .line 120
    :cond_2
    monitor-exit v1

    .line 121
    invoke-virtual {p1, v2}, Lcn;->b(Ljava/lang/Object;)Z

    .line 122
    .line 123
    .line 124
    const-string p0, "Initialize extensions"

    .line 125
    .line 126
    return-object p0

    .line 127
    :catchall_0
    move-exception p0

    .line 128
    monitor-exit v1

    .line 129
    throw p0

    .line 130
    :sswitch_1
    check-cast p0, Ljava/util/concurrent/atomic/AtomicReference;

    .line 131
    .line 132
    invoke-virtual {p0, p1}, Ljava/util/concurrent/atomic/AtomicReference;->set(Ljava/lang/Object;)V

    .line 133
    .line 134
    .line 135
    const-string p0, "mReleasedFuture"

    .line 136
    .line 137
    return-object p0

    .line 138
    :sswitch_2
    check-cast p0, Lsw;

    .line 139
    .line 140
    iget-object v0, p0, Lsw;->n:Lqu;

    .line 141
    .line 142
    invoke-virtual {v0}, Lqu;->f()V

    .line 143
    .line 144
    .line 145
    iget-object v0, p0, Lsw;->o:Lxt2;

    .line 146
    .line 147
    invoke-virtual {v0}, Lxt2;->a()Z

    .line 148
    .line 149
    .line 150
    move-result v0

    .line 151
    const/4 v2, 0x1

    .line 152
    if-eqz v0, :cond_5

    .line 153
    .line 154
    iget-object v0, p0, Lsw;->o:Lxt2;

    .line 155
    .line 156
    invoke-virtual {v0}, Lxt2;->getValue()Ljava/lang/Object;

    .line 157
    .line 158
    .line 159
    move-result-object v0

    .line 160
    check-cast v0, Lig2;

    .line 161
    .line 162
    iget-object v3, v0, Lig2;->a:Ljava/lang/Object;

    .line 163
    .line 164
    monitor-enter v3

    .line 165
    :try_start_1
    iput-boolean v2, v0, Lig2;->f:Z

    .line 166
    .line 167
    iget-object v4, v0, Lig2;->d:Ljava/util/LinkedHashMap;

    .line 168
    .line 169
    invoke-virtual {v4}, Ljava/util/LinkedHashMap;->values()Ljava/util/Collection;

    .line 170
    .line 171
    .line 172
    move-result-object v4

    .line 173
    invoke-interface {v4}, Ljava/lang/Iterable;->iterator()Ljava/util/Iterator;

    .line 174
    .line 175
    .line 176
    move-result-object v4

    .line 177
    :goto_1
    invoke-interface {v4}, Ljava/util/Iterator;->hasNext()Z

    .line 178
    .line 179
    .line 180
    move-result v5

    .line 181
    if-eqz v5, :cond_3

    .line 182
    .line 183
    invoke-interface {v4}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 184
    .line 185
    .line 186
    move-result-object v5

    .line 187
    check-cast v5, Lgg2;

    .line 188
    .line 189
    iget-object v5, v5, Lgg2;->c:Ljava/util/concurrent/atomic/AtomicBoolean;

    .line 190
    .line 191
    invoke-virtual {v5, v1}, Ljava/util/concurrent/atomic/AtomicBoolean;->set(Z)V

    .line 192
    .line 193
    .line 194
    goto :goto_1

    .line 195
    :cond_3
    iget-object v4, v0, Lig2;->d:Ljava/util/LinkedHashMap;

    .line 196
    .line 197
    invoke-virtual {v4}, Ljava/util/LinkedHashMap;->clear()V

    .line 198
    .line 199
    .line 200
    iget-object v4, v0, Lig2;->g:Landroid/os/HandlerThread;

    .line 201
    .line 202
    iget-object v5, v0, Lig2;->c:Lhg2;

    .line 203
    .line 204
    iget-object v6, v0, Lig2;->h:Landroid/os/Handler;

    .line 205
    .line 206
    if-eqz v6, :cond_4

    .line 207
    .line 208
    new-instance v7, Lfg2;

    .line 209
    .line 210
    invoke-direct {v7, v5, v4, v1}, Lfg2;-><init>(Lhg2;Landroid/os/HandlerThread;B)V

    .line 211
    .line 212
    .line 213
    invoke-virtual {v6, v7}, Landroid/os/Handler;->post(Ljava/lang/Runnable;)Z

    .line 214
    .line 215
    .line 216
    :cond_4
    const/4 v1, 0x0

    .line 217
    iput-object v1, v0, Lig2;->g:Landroid/os/HandlerThread;

    .line 218
    .line 219
    iput-object v1, v0, Lig2;->h:Landroid/os/Handler;

    .line 220
    .line 221
    iput-object v1, v0, Lig2;->c:Lhg2;

    .line 222
    .line 223
    const/4 v1, -0x1

    .line 224
    iput v1, v0, Lig2;->e:I
    :try_end_1
    .catchall {:try_start_1 .. :try_end_1} :catchall_1

    .line 225
    .line 226
    monitor-exit v3

    .line 227
    goto :goto_2

    .line 228
    :catchall_1
    move-exception p0

    .line 229
    monitor-exit v3

    .line 230
    throw p0

    .line 231
    :cond_5
    :goto_2
    iget-object v0, p0, Lsw;->a:Lwu;

    .line 232
    .line 233
    iget-object v1, v0, Lwu;->a:Ljava/lang/Object;

    .line 234
    .line 235
    monitor-enter v1

    .line 236
    :try_start_2
    iget-object v3, v0, Lwu;->b:Ljava/util/LinkedHashMap;

    .line 237
    .line 238
    invoke-interface {v3}, Ljava/util/Map;->isEmpty()Z

    .line 239
    .line 240
    .line 241
    move-result v3

    .line 242
    iget-object v4, v0, Lwu;->d:Lom1;

    .line 243
    .line 244
    if-eqz v3, :cond_7

    .line 245
    .line 246
    if-nez v4, :cond_6

    .line 247
    .line 248
    sget-object v4, Lud1;->Y:Lud1;

    .line 249
    .line 250
    :cond_6
    monitor-exit v1

    .line 251
    goto :goto_4

    .line 252
    :cond_7
    if-nez v4, :cond_8

    .line 253
    .line 254
    new-instance v3, Lb70;

    .line 255
    .line 256
    invoke-direct {v3, v0, v2}, Lb70;-><init>(Ljava/lang/Object;B)V

    .line 257
    .line 258
    .line 259
    invoke-static {v3}, Lkw3;->a(Ldn;)Lfn;

    .line 260
    .line 261
    .line 262
    move-result-object v4

    .line 263
    iput-object v4, v0, Lwu;->d:Lom1;

    .line 264
    .line 265
    :cond_8
    iget-object v2, v0, Lwu;->c:Ljava/util/HashSet;

    .line 266
    .line 267
    iget-object v3, v0, Lwu;->b:Ljava/util/LinkedHashMap;

    .line 268
    .line 269
    invoke-virtual {v3}, Ljava/util/LinkedHashMap;->values()Ljava/util/Collection;

    .line 270
    .line 271
    .line 272
    move-result-object v3

    .line 273
    invoke-interface {v2, v3}, Ljava/util/Set;->addAll(Ljava/util/Collection;)Z

    .line 274
    .line 275
    .line 276
    iget-object v2, v0, Lwu;->b:Ljava/util/LinkedHashMap;

    .line 277
    .line 278
    invoke-virtual {v2}, Ljava/util/LinkedHashMap;->values()Ljava/util/Collection;

    .line 279
    .line 280
    .line 281
    move-result-object v2

    .line 282
    invoke-interface {v2}, Ljava/util/Collection;->iterator()Ljava/util/Iterator;

    .line 283
    .line 284
    .line 285
    move-result-object v2

    .line 286
    :goto_3
    invoke-interface {v2}, Ljava/util/Iterator;->hasNext()Z

    .line 287
    .line 288
    .line 289
    move-result v3

    .line 290
    if-eqz v3, :cond_9

    .line 291
    .line 292
    invoke-interface {v2}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 293
    .line 294
    .line 295
    move-result-object v3

    .line 296
    check-cast v3, Lgt;

    .line 297
    .line 298
    invoke-interface {v3}, Lgt;->c()Lom1;

    .line 299
    .line 300
    .line 301
    move-result-object v5

    .line 302
    new-instance v6, Lv5;

    .line 303
    .line 304
    const/16 v7, 0x8

    .line 305
    .line 306
    invoke-direct {v6, v0, v3, v7}, Lv5;-><init>(Ljava/lang/Object;Ljava/lang/Object;B)V

    .line 307
    .line 308
    .line 309
    invoke-static {}, Lif0;->a()Lif0;

    .line 310
    .line 311
    .line 312
    move-result-object v3

    .line 313
    invoke-interface {v5, v6, v3}, Lom1;->a(Ljava/lang/Runnable;Ljava/util/concurrent/Executor;)V

    .line 314
    .line 315
    .line 316
    goto :goto_3

    .line 317
    :cond_9
    iget-object v0, v0, Lwu;->b:Ljava/util/LinkedHashMap;

    .line 318
    .line 319
    invoke-virtual {v0}, Ljava/util/LinkedHashMap;->clear()V

    .line 320
    .line 321
    .line 322
    monitor-exit v1
    :try_end_2
    .catchall {:try_start_2 .. :try_end_2} :catchall_2

    .line 323
    :goto_4
    new-instance v0, Lv5;

    .line 324
    .line 325
    const/16 v1, 0xa

    .line 326
    .line 327
    invoke-direct {v0, p0, p1, v1}, Lv5;-><init>(Ljava/lang/Object;Ljava/lang/Object;B)V

    .line 328
    .line 329
    .line 330
    iget-object p0, p0, Lsw;->d:Ljava/util/concurrent/Executor;

    .line 331
    .line 332
    invoke-interface {v4, v0, p0}, Lom1;->a(Ljava/lang/Runnable;Ljava/util/concurrent/Executor;)V

    .line 333
    .line 334
    .line 335
    const-string p0, "CameraX shutdownInternal"

    .line 336
    .line 337
    return-object p0

    .line 338
    :goto_5
    :try_start_3
    monitor-exit v1
    :try_end_3
    .catchall {:try_start_3 .. :try_end_3} :catchall_2

    .line 339
    throw p0

    .line 340
    :catchall_2
    move-exception p0

    .line 341
    goto :goto_5

    .line 342
    :sswitch_3
    check-cast p0, Lwu;

    .line 343
    .line 344
    iget-object v0, p0, Lwu;->a:Ljava/lang/Object;

    .line 345
    .line 346
    monitor-enter v0

    .line 347
    :try_start_4
    iput-object p1, p0, Lwu;->e:Lcn;

    .line 348
    .line 349
    monitor-exit v0
    :try_end_4
    .catchall {:try_start_4 .. :try_end_4} :catchall_3

    .line 350
    const-string p0, "CameraRepository-deinit"

    .line 351
    .line 352
    return-object p0

    .line 353
    :goto_6
    :try_start_5
    monitor-exit v0
    :try_end_5
    .catchall {:try_start_5 .. :try_end_5} :catchall_3

    .line 354
    throw p0

    .line 355
    :catchall_3
    move-exception p0

    .line 356
    goto :goto_6

    .line 357
    :sswitch_4
    check-cast p0, Loh1;

    .line 358
    .line 359
    const-string v0, "Job.asListenableFuture"

    .line 360
    .line 361
    new-instance v1, Lj;

    .line 362
    .line 363
    const/4 v2, 0x7

    .line 364
    invoke-direct {v1, p1, v2}, Lj;-><init>(Ljava/lang/Object;B)V

    .line 365
    .line 366
    .line 367
    invoke-virtual {p0, v1}, Loh1;->D(Lkotlin/jvm/functions/Function1;)Lpg0;

    .line 368
    .line 369
    .line 370
    return-object v0

    .line 371
    :sswitch_data_0
    .sparse-switch
        0x0 -> :sswitch_4
        0x1 -> :sswitch_3
        0x2 -> :sswitch_2
        0x7 -> :sswitch_1
        0x9 -> :sswitch_0
    .end sparse-switch
.end method
