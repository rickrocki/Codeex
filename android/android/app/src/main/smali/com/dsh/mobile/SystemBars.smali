.class public final Lcom/dsh/mobile/SystemBars;
.super Ljava/lang/Object;

# The window insets controllers were inlined into MainActivity by R8.
.method public static apply(Lcom/dsh/mobile/MainActivity;Lcom/dsh/mobile/StartupSurface;)V
    .locals 4

    invoke-virtual {p0}, Landroid/app/Activity;->getWindow()Landroid/view/Window;

    .line 33
    .line 34
    .line 35
    move-result-object v0

    .line 36
    const/4 v1, 0x0

    .line 37
    invoke-static {v0, v1}, Lsz3;->b(Landroid/view/Window;Z)V

    .line 38
    .line 39
    .line 40
    invoke-static {v0}, Lcom/dsh/mobile/MainActivityKt;->access$transparentSystemBars(Landroid/view/Window;)V

    .line 41
    .line 42
    .line 43
    sget v1, Landroid/os/Build$VERSION;->SDK_INT:I

    .line 44
    .line 45
    const/16 v2, 0x1d

    .line 46
    .line 47
    if-lt v1, v2, :cond_0

    .line 48
    .line 49
    invoke-static {v0}, Lmj;->q(Landroid/view/Window;)V

    .line 50
    .line 51
    .line 52
    :cond_0
    invoke-virtual {v0}, Landroid/view/Window;->getDecorView()Landroid/view/View;

    .line 53
    .line 54
    .line 55
    move-result-object v1

    .line 56
    new-instance v2, Lnu0;

    .line 57
    .line 58
    invoke-direct {v2, v1}, Lnu0;-><init>(Landroid/view/View;)V

    .line 59
    .line 60
    .line 61
    sget v1, Landroid/os/Build$VERSION;->SDK_INT:I

    .line 62
    .line 63
    const/16 v3, 0x23

    .line 64
    .line 65
    if-lt v1, v3, :cond_1

    .line 66
    .line 67
    new-instance v1, Llb3;

    .line 68
    .line 69
    invoke-direct {v1, v0, v2}, Lkb3;-><init>(Landroid/view/Window;Lnu0;)V

    .line 70
    .line 71
    .line 72
    goto :goto_0

    .line 73
    :cond_1
    const/16 v3, 0x1e

    .line 74
    .line 75
    if-lt v1, v3, :cond_2

    .line 76
    .line 77
    new-instance v1, Lkb3;

    .line 78
    .line 79
    invoke-direct {v1, v0, v2}, Lkb3;-><init>(Landroid/view/Window;Lnu0;)V

    .line 80
    .line 81
    .line 82
    goto :goto_0

    .line 83
    :cond_2
    const/16 v3, 0x1a

    .line 84
    .line 85
    if-lt v1, v3, :cond_3

    .line 86
    .line 87
    new-instance v1, Ljb3;

    .line 88
    .line 89
    invoke-direct {v1, v0, v2}, Lib3;-><init>(Landroid/view/Window;Lnu0;)V

    .line 90
    .line 91
    .line 92
    goto :goto_0

    .line 93
    :cond_3
    new-instance v1, Lib3;

    .line 94
    .line 95
    invoke-direct {v1, v0, v2}, Lib3;-><init>(Landroid/view/Window;Lnu0;)V

    .line 96
    .line 97
    .line 98
    :goto_0
    invoke-virtual {p1, p0}, Lcom/dsh/mobile/StartupSurface;->isNight(Landroid/content/Context;)Z

    .line 99
    .line 100
    .line 101
    move-result p0

    .line 102
    xor-int/lit8 p0, p0, 0x1

    .line 103
    .line 104
    invoke-virtual {v1, p0}, Lyz3;->d(Z)V

    .line 105
    .line 106
    .line 107
    invoke-virtual {v1, p0}, Lyz3;->c(Z)V

    .line 108
    .line 109
    .line 110
    return-void
.end method
