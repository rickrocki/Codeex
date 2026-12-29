.class public final Lcom/dsh/mobile/QrScanActivity;
.super Lh40;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# annotations
.annotation system Ldalvik/annotation/MemberClasses;
    value = {
        Lcom/dsh/mobile/QrScanActivity$Companion;
    }
.end annotation


# static fields
.field public static final Companion:Lcom/dsh/mobile/QrScanActivity$Companion;

.field public static final ERROR_CANCELLED:Ljava/lang/String; = "qr_cancelled"

.field public static final ERROR_DENIED:Ljava/lang/String; = "qr_denied"

.field public static final ERROR_FAILED:Ljava/lang/String; = "qr_scan_failed"

.field public static final ERROR_NO_CAMERA:Ljava/lang/String; = "qr_no_camera"

.field public static final EXTRA_CLOSE:Ljava/lang/String; = "close"

.field public static final EXTRA_HINT:Ljava/lang/String; = "hint"

.field public static final EXTRA_TITLE:Ljava/lang/String; = "title"

.field public static final RESULT_VALUE:Ljava/lang/String; = "value"

.field private static final TAG:Ljava/lang/String; = "QrScanActivity"


# instance fields
.field private final cameraPermission:Landroidx/activity/result/ActivityResultLauncher;
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "Landroidx/activity/result/ActivityResultLauncher;"
        }
    .end annotation
.end field

.field private cameraProvider:Lu52;

.field private cameraProviderUsed:Lfq;

.field private chrome:Landroid/widget/FrameLayout;

.field private delivered:Z

.field private executor:Ljava/util/concurrent/ExecutorService;

.field private hintText:Landroid/widget/TextView;

.field private previewView:Lh52;

.field private scanner:Lcom/google/mlkit/vision/barcode/BarcodeScanner;

.field private started:Z


# direct methods
.method static constructor <clinit>()V
    .locals 2

    .line 1
    new-instance v0, Lcom/dsh/mobile/QrScanActivity$Companion;

    .line 2
    .line 3
    const/4 v1, 0x0

    .line 4
    invoke-direct {v0, v1}, Lcom/dsh/mobile/QrScanActivity$Companion;-><init>(Lkotlin/jvm/internal/DefaultConstructorMarker;)V

    .line 5
    .line 6
    .line 7
    sput-object v0, Lcom/dsh/mobile/QrScanActivity;->Companion:Lcom/dsh/mobile/QrScanActivity$Companion;

    .line 8
    .line 9
    return-void
.end method

.method public constructor <init>()V
    .locals 2

    .line 1
    invoke-direct {p0}, Lh40;-><init>()V

    .line 2
    .line 3
    .line 4
    new-instance v0, Lm3;

    .line 5
    .line 6
    const/4 v1, 0x2

    .line 7
    invoke-direct {v0, v1}, Lm3;-><init>(B)V

    .line 8
    .line 9
    .line 10
    new-instance v1, Lu72;

    .line 11
    .line 12
    invoke-direct {v1, p0}, Lu72;-><init>(Lcom/dsh/mobile/QrScanActivity;)V

    .line 13
    .line 14
    .line 15
    invoke-virtual {p0, v0, v1}, Lh40;->registerForActivityResult(Landroidx/activity/result/contract/ActivityResultContract;Landroidx/activity/result/ActivityResultCallback;)Landroidx/activity/result/ActivityResultLauncher;

    .line 16
    .line 17
    .line 18
    move-result-object v0

    .line 19
    iput-object v0, p0, Lcom/dsh/mobile/QrScanActivity;->cameraPermission:Landroidx/activity/result/ActivityResultLauncher;

    .line 20
    .line 21
    return-void
.end method

.method public static final synthetic access$finishCancelled(Lcom/dsh/mobile/QrScanActivity;)V
    .locals 0

    .line 1
    invoke-direct {p0}, Lcom/dsh/mobile/QrScanActivity;->finishCancelled()V

    .line 2
    .line 3
    .line 4
    return-void
.end method

.method public static final synthetic access$getCameraProviderUsed$p(Lcom/dsh/mobile/QrScanActivity;)Lfq;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/dsh/mobile/QrScanActivity;->cameraProviderUsed:Lfq;

    .line 2
    .line 3
    return-object p0
.end method

.method private static final cameraPermission$lambda$0(Lcom/dsh/mobile/QrScanActivity;Z)V
    .locals 1

    .line 1
    if-eqz p1, :cond_0

    .line 2
    .line 3
    invoke-direct {p0}, Lcom/dsh/mobile/QrScanActivity;->startCamera()V

    .line 4
    .line 5
    .line 6
    return-void

    .line 7
    :cond_0
    const-string p1, "qr_denied"

    .line 8
    .line 9
    const-string v0, "\u6ca1\u6709\u76f8\u673a\u6743\u9650\uff0c\u626b\u4e0d\u4e86\u7801"

    .line 10
    .line 11
    invoke-direct {p0, p1, v0}, Lcom/dsh/mobile/QrScanActivity;->finishError(Ljava/lang/String;Ljava/lang/String;)V

    .line 12
    .line 13
    .line 14
    return-void
.end method

.method public static synthetic d(Lcd1;Ljv2;)V
    .locals 0

    .line 1
    invoke-static {p0, p1}, Lcom/dsh/mobile/QrScanActivity;->startCamera$lambda$0$1$2(Lcd1;Ljv2;)V

    .line 2
    .line 3
    .line 4
    return-void
.end method

.method private final deliver(Ljava/lang/String;)V
    .locals 2

    .line 1
    iget-boolean v0, p0, Lcom/dsh/mobile/QrScanActivity;->delivered:Z

    .line 2
    .line 3
    if-eqz v0, :cond_0

    .line 4
    .line 5
    return-void

    .line 6
    :cond_0
    const/4 v0, 0x1

    .line 7
    iput-boolean v0, p0, Lcom/dsh/mobile/QrScanActivity;->delivered:Z

    .line 8
    .line 9
    new-instance v0, Lc62;

    .line 10
    .line 11
    const/4 v1, 0x6

    .line 12
    invoke-direct {v0, p0, p1, v1}, Lc62;-><init>(Ljava/lang/Object;Ljava/lang/Object;B)V

    .line 13
    .line 14
    .line 15
    invoke-virtual {p0, v0}, Landroid/app/Activity;->runOnUiThread(Ljava/lang/Runnable;)V

    .line 16
    .line 17
    .line 18
    return-void
.end method

.method private static final deliver$lambda$0(Lcom/dsh/mobile/QrScanActivity;Ljava/lang/String;)V
    .locals 2

    .line 1
    new-instance v0, Landroid/content/Intent;

    .line 2
    .line 3
    invoke-direct {v0}, Landroid/content/Intent;-><init>()V

    .line 4
    .line 5
    .line 6
    const-string v1, "value"

    .line 7
    .line 8
    invoke-virtual {v0, v1, p1}, Landroid/content/Intent;->putExtra(Ljava/lang/String;Ljava/lang/String;)Landroid/content/Intent;

    .line 9
    .line 10
    .line 11
    move-result-object p1

    .line 12
    const/4 v0, -0x1

    .line 13
    invoke-virtual {p0, v0, p1}, Landroid/app/Activity;->setResult(ILandroid/content/Intent;)V

    .line 14
    .line 15
    .line 16
    invoke-virtual {p0}, Landroid/app/Activity;->finish()V

    .line 17
    .line 18
    .line 19
    return-void
.end method

.method public static synthetic e(Landroid/view/ScaleGestureDetector;Lcom/dsh/mobile/QrScanActivity;Landroid/view/View;Landroid/view/MotionEvent;)Z
    .locals 0

    .line 1
    invoke-static {p0, p1, p2, p3}, Lcom/dsh/mobile/QrScanActivity;->onCreate$lambda$7(Landroid/view/ScaleGestureDetector;Lcom/dsh/mobile/QrScanActivity;Landroid/view/View;Landroid/view/MotionEvent;)Z

    .line 2
    .line 3
    .line 4
    move-result p0

    .line 5
    return p0
.end method

.method public static synthetic f(Lcom/dsh/mobile/QrScanActivity;Ljava/lang/String;)V
    .locals 0

    .line 1
    invoke-static {p0, p1}, Lcom/dsh/mobile/QrScanActivity;->deliver$lambda$0(Lcom/dsh/mobile/QrScanActivity;Ljava/lang/String;)V

    .line 2
    .line 3
    .line 4
    return-void
.end method

.method private final finishCancelled()V
    .locals 2

    .line 1
    iget-boolean v0, p0, Lcom/dsh/mobile/QrScanActivity;->delivered:Z

    .line 2
    .line 3
    if-eqz v0, :cond_0

    .line 4
    .line 5
    return-void

    .line 6
    :cond_0
    const/4 v0, 0x1

    .line 7
    iput-boolean v0, p0, Lcom/dsh/mobile/QrScanActivity;->delivered:Z

    .line 8
    .line 9
    const-string v0, "qr_cancelled"

    .line 10
    .line 11
    const-string v1, "\u5df2\u53d6\u6d88"

    .line 12
    .line 13
    invoke-direct {p0, v0, v1}, Lcom/dsh/mobile/QrScanActivity;->finishError(Ljava/lang/String;Ljava/lang/String;)V

    .line 14
    .line 15
    .line 16
    return-void
.end method

.method private final finishError(Ljava/lang/String;Ljava/lang/String;)V
    .locals 2

    .line 1
    new-instance v0, Landroid/content/Intent;

    .line 2
    .line 3
    invoke-direct {v0}, Landroid/content/Intent;-><init>()V

    .line 4
    .line 5
    .line 6
    const-string v1, "error"

    .line 7
    .line 8
    invoke-virtual {v0, v1, p1}, Landroid/content/Intent;->putExtra(Ljava/lang/String;Ljava/lang/String;)Landroid/content/Intent;

    .line 9
    .line 10
    .line 11
    move-result-object p1

    .line 12
    const-string v0, "message"

    .line 13
    .line 14
    invoke-virtual {p1, v0, p2}, Landroid/content/Intent;->putExtra(Ljava/lang/String;Ljava/lang/String;)Landroid/content/Intent;

    .line 15
    .line 16
    .line 17
    move-result-object p1

    .line 18
    const/4 p2, 0x0

    .line 19
    invoke-virtual {p0, p2, p1}, Landroid/app/Activity;->setResult(ILandroid/content/Intent;)V

    .line 20
    .line 21
    .line 22
    invoke-virtual {p0}, Landroid/app/Activity;->finish()V

    .line 23
    .line 24
    .line 25
    return-void
.end method

.method public static synthetic g(Lcom/dsh/mobile/QrScanActivity;Lad1;)V
    .locals 0

    .line 1
    invoke-static {p0, p1}, Lcom/dsh/mobile/QrScanActivity;->startCamera$lambda$0$1(Lcom/dsh/mobile/QrScanActivity;Lcd1;)V

    .line 2
    .line 3
    .line 4
    return-void
.end method

.method public static synthetic h(Lcom/dsh/mobile/QrScanActivity;Z)V
    .locals 0

    .line 1
    invoke-static {p0, p1}, Lcom/dsh/mobile/QrScanActivity;->cameraPermission$lambda$0(Lcom/dsh/mobile/QrScanActivity;Z)V

    .line 2
    .line 3
    .line 4
    return-void
.end method

.method private final hasCamera()Z
    .locals 1

    .line 1
    const-string v0, "android.permission.CAMERA"

    .line 2
    .line 3
    invoke-static {p0, v0}, Luj3;->a(Landroid/content/Context;Ljava/lang/String;)I

    .line 4
    .line 5
    .line 6
    move-result p0

    .line 7
    if-nez p0, :cond_0

    .line 8
    .line 9
    const/4 p0, 0x1

    .line 10
    return p0

    .line 11
    :cond_0
    const/4 p0, 0x0

    .line 12
    return p0
.end method

.method public static synthetic i(Lcom/dsh/mobile/QrScanActivity;Ljava/lang/Object;)V
    .locals 0

    .line 1
    invoke-static {p0, p1}, Lcom/dsh/mobile/QrScanActivity;->startCamera$lambda$0$1$0(Lcom/dsh/mobile/QrScanActivity;Ljava/lang/Object;)V

    .line 2
    .line 3
    .line 4
    return-void
.end method

.method public static synthetic j(Lrz;Lcom/dsh/mobile/QrScanActivity;)V
    .locals 0

    .line 1
    invoke-static {p0, p1}, Lcom/dsh/mobile/QrScanActivity;->startCamera$lambda$0(Lom1;Lcom/dsh/mobile/QrScanActivity;)V

    .line 2
    .line 3
    .line 4
    return-void
.end method

.method public static synthetic k(Lcom/dsh/mobile/QrScanActivity;Landroid/view/View;)V
    .locals 0

    .line 1
    invoke-static {p0, p1}, Lcom/dsh/mobile/QrScanActivity;->onCreate$lambda$3$0(Lcom/dsh/mobile/QrScanActivity;Landroid/view/View;)V

    .line 2
    .line 3
    .line 4
    return-void
.end method

.method public static synthetic l(Ljava/lang/Exception;)V
    .locals 0

    .line 1
    invoke-static {p0}, Lcom/dsh/mobile/QrScanActivity;->startCamera$lambda$0$1$1(Ljava/lang/Exception;)V

    .line 2
    .line 3
    .line 4
    return-void
.end method

.method private static final onCreate$lambda$3$0(Lcom/dsh/mobile/QrScanActivity;Landroid/view/View;)V
    .locals 0

    .line 1
    invoke-direct {p0}, Lcom/dsh/mobile/QrScanActivity;->finishCancelled()V

    .line 2
    .line 3
    .line 4
    return-void
.end method

.method private static final onCreate$lambda$7(Landroid/view/ScaleGestureDetector;Lcom/dsh/mobile/QrScanActivity;Landroid/view/View;Landroid/view/MotionEvent;)Z
    .locals 2

    .line 1
    invoke-virtual {p0, p3}, Landroid/view/ScaleGestureDetector;->onTouchEvent(Landroid/view/MotionEvent;)Z

    .line 2
    .line 3
    .line 4
    invoke-virtual {p3}, Landroid/view/MotionEvent;->getActionMasked()I

    .line 5
    .line 6
    .line 7
    move-result p2

    .line 8
    const/4 v0, 0x1

    .line 9
    if-ne p2, v0, :cond_1

    .line 10
    .line 11
    invoke-virtual {p0}, Landroid/view/ScaleGestureDetector;->isInProgress()Z

    .line 12
    .line 13
    .line 14
    move-result p0

    .line 15
    if-nez p0, :cond_1

    .line 16
    .line 17
    iget-object p0, p1, Lcom/dsh/mobile/QrScanActivity;->previewView:Lh52;

    .line 18
    .line 19
    if-eqz p0, :cond_0

    .line 20
    .line 21
    invoke-virtual {p0}, Lh52;->getMeteringPointFactory()Los1;

    .line 22
    .line 23
    .line 24
    move-result-object p0

    .line 25
    invoke-virtual {p3}, Landroid/view/MotionEvent;->getX()F

    .line 26
    .line 27
    .line 28
    move-result p2

    .line 29
    invoke-virtual {p3}, Landroid/view/MotionEvent;->getY()F

    .line 30
    .line 31
    .line 32
    move-result p3

    .line 33
    const v1, 0x3e19999a    # 0.15f

    .line 34
    .line 35
    .line 36
    invoke-virtual {p0, p2, p3, v1}, Los1;->b(FFF)Lns1;

    .line 37
    .line 38
    .line 39
    move-result-object p0

    .line 40
    iget-object p1, p1, Lcom/dsh/mobile/QrScanActivity;->cameraProviderUsed:Lfq;

    .line 41
    .line 42
    if-eqz p1, :cond_1

    .line 43
    .line 44
    invoke-interface {p1}, Lfq;->b()Lpr;

    .line 45
    .line 46
    .line 47
    move-result-object p1

    .line 48
    if-eqz p1, :cond_1

    .line 49
    .line 50
    new-instance p2, Leu0;

    .line 51
    .line 52
    const/4 p3, 0x7

    .line 53
    invoke-direct {p2, p0, p3}, Leu0;-><init>(Lns1;I)V

    .line 54
    .line 55
    .line 56
    new-instance p0, Leu0;

    .line 57
    .line 58
    invoke-direct {p0, p2}, Leu0;-><init>(Leu0;)V

    .line 59
    .line 60
    .line 61
    invoke-interface {p1, p0}, Lpr;->p(Leu0;)Lom1;

    .line 62
    .line 63
    .line 64
    return v0

    .line 65
    :cond_0
    const-string p0, "previewView"

    .line 66
    .line 67
    invoke-static {p0}, Lag1;->j(Ljava/lang/String;)V

    .line 68
    .line 69
    .line 70
    const/4 p0, 0x0

    .line 71
    throw p0

    .line 72
    :cond_1
    return v0
.end method

.method private final startCamera()V
    .locals 3

    .line 1
    iget-boolean v0, p0, Lcom/dsh/mobile/QrScanActivity;->started:Z

    .line 2
    .line 3
    if-eqz v0, :cond_0

    .line 4
    .line 5
    return-void

    .line 6
    :cond_0
    const/4 v0, 0x1

    .line 7
    iput-boolean v0, p0, Lcom/dsh/mobile/QrScanActivity;->started:Z

    .line 8
    .line 9
    sget-object v0, Lu52;->X:Lu52;

    .line 10
    .line 11
    invoke-static {p0}, Luv3;->b(Landroid/content/ContextWrapper;)Lrz;

    .line 12
    .line 13
    .line 14
    move-result-object v0

    .line 15
    new-instance v1, Lc62;

    .line 16
    .line 17
    const/4 v2, 0x7

    .line 18
    invoke-direct {v1, v0, p0, v2}, Lc62;-><init>(Ljava/lang/Object;Ljava/lang/Object;B)V

    .line 19
    .line 20
    .line 21
    invoke-static {p0}, Luj3;->d(Landroid/content/Context;)Ljava/util/concurrent/Executor;

    .line 22
    .line 23
    .line 24
    move-result-object p0

    .line 25
    invoke-virtual {v0, v1, p0}, Luz0;->a(Ljava/lang/Runnable;Ljava/util/concurrent/Executor;)V

    .line 26
    .line 27
    .line 28
    return-void
.end method

.method private static final startCamera$lambda$0(Lom1;Lcom/dsh/mobile/QrScanActivity;)V
    .locals 11

    .line 1
    :try_start_0
    invoke-interface {p0}, Ljava/util/concurrent/Future;->get()Ljava/lang/Object;

    .line 2
    .line 3
    .line 4
    move-result-object p0

    .line 5
    check-cast p0, Lu52;

    .line 6
    .line 7
    iput-object p0, p1, Lcom/dsh/mobile/QrScanActivity;->cameraProvider:Lu52;

    .line 8
    .line 9
    new-instance v0, Lgb1;

    .line 10
    .line 11
    const/4 v1, 0x2

    .line 12
    invoke-direct {v0, v1}, Lgb1;-><init>(B)V

    .line 13
    .line 14
    .line 15
    invoke-virtual {v0}, Lgb1;->d()Ls42;

    .line 16
    .line 17
    .line 18
    move-result-object v0

    .line 19
    iget-object v2, p1, Lcom/dsh/mobile/QrScanActivity;->previewView:Lh52;

    .line 20
    .line 21
    const/4 v3, 0x0

    .line 22
    if-eqz v2, :cond_2

    .line 23
    .line 24
    invoke-virtual {v2}, Lh52;->getSurfaceProvider()Lr42;

    .line 25
    .line 26
    .line 27
    move-result-object v2

    .line 28
    invoke-virtual {v0, v2}, Ls42;->K(Lr42;)V

    .line 29
    .line 30
    .line 31
    new-instance v2, Lgb1;

    .line 32
    .line 33
    const/4 v4, 0x0

    .line 34
    invoke-direct {v2, v4}, Lgb1;-><init>(B)V

    .line 35
    .line 36
    .line 37
    iget-object v5, v2, Lgb1;->X:Lcu1;

    .line 38
    .line 39
    sget-object v6, Lnb1;->X:Lce;

    .line 40
    .line 41
    invoke-static {v4}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 42
    .line 43
    .line 44
    move-result-object v7

    .line 45
    invoke-virtual {v5, v6, v7}, Lcu1;->n(Lce;Ljava/lang/Object;)V

    .line 46
    .line 47
    .line 48
    sget-object v6, Lgw1;->Y:Lgw1;

    .line 49
    .line 50
    new-instance v7, Lee2;

    .line 51
    .line 52
    new-instance v8, Landroid/util/Size;

    .line 53
    .line 54
    const/16 v9, 0x780

    .line 55
    .line 56
    const/16 v10, 0x438

    .line 57
    .line 58
    invoke-direct {v8, v9, v10}, Landroid/util/Size;-><init>(II)V

    .line 59
    .line 60
    .line 61
    invoke-direct {v7, v8}, Lee2;-><init>(Landroid/util/Size;)V

    .line 62
    .line 63
    .line 64
    new-instance v8, Lde2;

    .line 65
    .line 66
    invoke-direct {v8, v6, v7, v3, v4}, Lde2;-><init>(Lgw1;Lee2;Lb70;I)V

    .line 67
    .line 68
    .line 69
    sget-object v6, Lrc1;->y:Lce;

    .line 70
    .line 71
    invoke-virtual {v5, v6, v8}, Lcu1;->n(Lce;Ljava/lang/Object;)V

    .line 72
    .line 73
    .line 74
    invoke-virtual {v2}, Lgb1;->a()Ljb1;

    .line 75
    .line 76
    .line 77
    move-result-object v2

    .line 78
    iget-object v5, p1, Lcom/dsh/mobile/QrScanActivity;->executor:Ljava/util/concurrent/ExecutorService;

    .line 79
    .line 80
    if-eqz v5, :cond_1

    .line 81
    .line 82
    new-instance v3, Lu72;

    .line 83
    .line 84
    invoke-direct {v3, p1}, Lu72;-><init>(Lcom/dsh/mobile/QrScanActivity;)V

    .line 85
    .line 86
    .line 87
    invoke-virtual {v2, v5, v3}, Ljb1;->N(Ljava/util/concurrent/Executor;Leb1;)V

    .line 88
    .line 89
    .line 90
    iget-object v3, p0, Lu52;->W:Lcl1;

    .line 91
    .line 92
    invoke-virtual {v3}, Lcl1;->o()V

    .line 93
    .line 94
    .line 95
    sget-object v3, Lyu;->e:Lyu;

    .line 96
    .line 97
    invoke-virtual {v3}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 98
    .line 99
    .line 100
    new-array v1, v1, [Lk23;

    .line 101
    .line 102
    aput-object v0, v1, v4

    .line 103
    .line 104
    const/4 v0, 0x1

    .line 105
    aput-object v2, v1, v0

    .line 106
    .line 107
    invoke-virtual {p0, p1, v3, v1}, Lu52;->b(Ljl1;Lyu;[Lk23;)Lfq;

    .line 108
    .line 109
    .line 110
    move-result-object p0

    .line 111
    iput-object p0, p1, Lcom/dsh/mobile/QrScanActivity;->cameraProviderUsed:Lfq;

    .line 112
    .line 113
    check-cast p0, Landroidx/camera/lifecycle/LifecycleCamera;

    .line 114
    .line 115
    invoke-virtual {p0}, Landroidx/camera/lifecycle/LifecycleCamera;->b()Lpr;

    .line 116
    .line 117
    .line 118
    move-result-object p0

    .line 119
    if-eqz p0, :cond_0

    .line 120
    .line 121
    invoke-interface {p0, v4}, Lpr;->j(Z)Lom1;

    .line 122
    .line 123
    .line 124
    :cond_0
    return-void

    .line 125
    :cond_1
    const-string p0, "executor"

    .line 126
    .line 127
    invoke-static {p0}, Lag1;->j(Ljava/lang/String;)V

    .line 128
    .line 129
    .line 130
    throw v3

    .line 131
    :cond_2
    const-string p0, "previewView"

    .line 132
    .line 133
    invoke-static {p0}, Lag1;->j(Ljava/lang/String;)V

    .line 134
    .line 135
    .line 136
    throw v3
    :try_end_0
    .catch Ljava/lang/Exception; {:try_start_0 .. :try_end_0} :catch_0

    .line 137
    :catch_0
    move-exception p0

    .line 138
    const-string v0, "QrScanActivity"

    .line 139
    .line 140
    const-string v1, "\u76f8\u673a\u8d77\u4e0d\u6765"

    .line 141
    .line 142
    invoke-static {v0, v1, p0}, Landroid/util/Log;->e(Ljava/lang/String;Ljava/lang/String;Ljava/lang/Throwable;)I

    .line 143
    .line 144
    .line 145
    const-string p0, "qr_no_camera"

    .line 146
    .line 147
    const-string v0, "\u76f8\u673a\u6253\u4e0d\u5f00"

    .line 148
    .line 149
    invoke-direct {p1, p0, v0}, Lcom/dsh/mobile/QrScanActivity;->finishError(Ljava/lang/String;Ljava/lang/String;)V

    .line 150
    .line 151
    .line 152
    return-void
.end method

.method private static final startCamera$lambda$0$1(Lcom/dsh/mobile/QrScanActivity;Lcd1;)V
    .locals 3

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-interface {p1}, Lcd1;->k()Landroid/media/Image;

    .line 5
    .line 6
    .line 7
    move-result-object v0

    .line 8
    if-eqz v0, :cond_1

    .line 9
    .line 10
    iget-boolean v1, p0, Lcom/dsh/mobile/QrScanActivity;->delivered:Z

    .line 11
    .line 12
    if-nez v1, :cond_1

    .line 13
    .line 14
    invoke-interface {p1}, Lcd1;->a0()Lnc1;

    .line 15
    .line 16
    .line 17
    move-result-object v1

    .line 18
    invoke-interface {v1}, Lnc1;->a()I

    .line 19
    .line 20
    .line 21
    move-result v1

    .line 22
    invoke-static {v0, v1}, Lcom/google/mlkit/vision/common/InputImage;->fromMediaImage(Landroid/media/Image;I)Lcom/google/mlkit/vision/common/InputImage;

    .line 23
    .line 24
    .line 25
    move-result-object v0

    .line 26
    invoke-virtual {v0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 27
    .line 28
    .line 29
    iget-object v1, p0, Lcom/dsh/mobile/QrScanActivity;->scanner:Lcom/google/mlkit/vision/barcode/BarcodeScanner;

    .line 30
    .line 31
    if-eqz v1, :cond_0

    .line 32
    .line 33
    invoke-interface {v1, v0}, Lcom/google/mlkit/vision/barcode/BarcodeScanner;->process(Lcom/google/mlkit/vision/common/InputImage;)Ljv2;

    .line 34
    .line 35
    .line 36
    move-result-object v0

    .line 37
    new-instance v1, Lu72;

    .line 38
    .line 39
    invoke-direct {v1, p0}, Lu72;-><init>(Lcom/dsh/mobile/QrScanActivity;)V

    .line 40
    .line 41
    .line 42
    check-cast v0, Lf24;

    .line 43
    .line 44
    invoke-virtual {v0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 45
    .line 46
    .line 47
    sget-object p0, Lpv2;->a:Llg1;

    .line 48
    .line 49
    invoke-virtual {v0, p0, v1}, Lf24;->c(Ljava/util/concurrent/Executor;Lkz1;)Lf24;

    .line 50
    .line 51
    .line 52
    new-instance v1, Lp42;

    .line 53
    .line 54
    const/4 v2, 0x4

    .line 55
    invoke-direct {v1, v2}, Lp42;-><init>(B)V

    .line 56
    .line 57
    .line 58
    invoke-virtual {v0, p0, v1}, Lf24;->b(Ljava/util/concurrent/Executor;Lfz1;)Lf24;

    .line 59
    .line 60
    .line 61
    new-instance p0, Lb70;

    .line 62
    .line 63
    const/16 v1, 0x18

    .line 64
    .line 65
    invoke-direct {p0, p1, v1}, Lb70;-><init>(Ljava/lang/Object;B)V

    .line 66
    .line 67
    .line 68
    invoke-virtual {v0, p0}, Lf24;->a(Lcz1;)Lf24;

    .line 69
    .line 70
    .line 71
    return-void

    .line 72
    :cond_0
    const-string p0, "scanner"

    .line 73
    .line 74
    invoke-static {p0}, Lag1;->j(Ljava/lang/String;)V

    .line 75
    .line 76
    .line 77
    const/4 p0, 0x0

    .line 78
    throw p0

    .line 79
    :cond_1
    invoke-interface {p1}, Lqd1;->close()V

    .line 80
    .line 81
    .line 82
    return-void
.end method

.method private static final startCamera$lambda$0$1$0(Lcom/dsh/mobile/QrScanActivity;Ljava/lang/Object;)V
    .locals 4

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    check-cast p1, Ljava/lang/Iterable;

    .line 5
    .line 6
    new-instance v0, Ljava/util/ArrayList;

    .line 7
    .line 8
    invoke-direct {v0}, Ljava/util/ArrayList;-><init>()V

    .line 9
    .line 10
    .line 11
    invoke-interface {p1}, Ljava/lang/Iterable;->iterator()Ljava/util/Iterator;

    .line 12
    .line 13
    .line 14
    move-result-object p1

    .line 15
    :cond_0
    :goto_0
    invoke-interface {p1}, Ljava/util/Iterator;->hasNext()Z

    .line 16
    .line 17
    .line 18
    move-result v1

    .line 19
    if-eqz v1, :cond_1

    .line 20
    .line 21
    invoke-interface {p1}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 22
    .line 23
    .line 24
    move-result-object v1

    .line 25
    check-cast v1, Lcom/google/mlkit/vision/barcode/common/Barcode;

    .line 26
    .line 27
    invoke-virtual {v1}, Lcom/google/mlkit/vision/barcode/common/Barcode;->getRawValue()Ljava/lang/String;

    .line 28
    .line 29
    .line 30
    move-result-object v1

    .line 31
    if-eqz v1, :cond_0

    .line 32
    .line 33
    invoke-interface {v0, v1}, Ljava/util/Collection;->add(Ljava/lang/Object;)Z

    .line 34
    .line 35
    .line 36
    goto :goto_0

    .line 37
    :cond_1
    invoke-virtual {v0}, Ljava/util/ArrayList;->size()I

    .line 38
    .line 39
    .line 40
    move-result p1

    .line 41
    const/4 v1, 0x0

    .line 42
    :cond_2
    if-ge v1, p1, :cond_3

    .line 43
    .line 44
    invoke-virtual {v0, v1}, Ljava/util/ArrayList;->get(I)Ljava/lang/Object;

    .line 45
    .line 46
    .line 47
    move-result-object v2

    .line 48
    add-int/lit8 v1, v1, 0x1

    .line 49
    .line 50
    move-object v3, v2

    .line 51
    check-cast v3, Ljava/lang/String;

    .line 52
    .line 53
    invoke-interface {v3}, Ljava/lang/CharSequence;->length()I

    .line 54
    .line 55
    .line 56
    move-result v3

    .line 57
    if-lez v3, :cond_2

    .line 58
    .line 59
    goto :goto_1

    .line 60
    :cond_3
    const/4 v2, 0x0

    .line 61
    :goto_1
    check-cast v2, Ljava/lang/String;

    .line 62
    .line 63
    if-eqz v2, :cond_4

    .line 64
    .line 65
    invoke-interface {v2}, Ljava/lang/CharSequence;->length()I

    .line 66
    .line 67
    .line 68
    move-result p1

    .line 69
    if-eqz p1, :cond_4

    .line 70
    .line 71
    invoke-direct {p0, v2}, Lcom/dsh/mobile/QrScanActivity;->deliver(Ljava/lang/String;)V

    .line 72
    .line 73
    .line 74
    :cond_4
    return-void
.end method

.method private static final startCamera$lambda$0$1$1(Ljava/lang/Exception;)V
    .locals 2

    .line 1
    invoke-virtual {p0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    const-string v0, "QrScanActivity"

    .line 5
    .line 6
    const-string v1, "\u8fd9\u4e00\u5e27\u6ca1\u8ba4\u51fa\u6765"

    .line 7
    .line 8
    invoke-static {v0, v1, p0}, Landroid/util/Log;->d(Ljava/lang/String;Ljava/lang/String;Ljava/lang/Throwable;)I

    .line 9
    .line 10
    .line 11
    return-void
.end method

.method private static final startCamera$lambda$0$1$2(Lcd1;Ljv2;)V
    .locals 0

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-interface {p0}, Lqd1;->close()V

    .line 5
    .line 6
    .line 7
    return-void
.end method


# virtual methods
.method public onCreate(Landroid/os/Bundle;)V
    .locals 12

    .line 1
    invoke-super {p0, p1}, Lh40;->onCreate(Landroid/os/Bundle;)V

    .line 2
    .line 3
    .line 4
    invoke-virtual {p0}, Landroid/app/Activity;->getIntent()Landroid/content/Intent;

    .line 5
    .line 6
    .line 7
    move-result-object p1

    .line 8
    const-string v0, "title"

    .line 9
    .line 10
    invoke-virtual {p1, v0}, Landroid/content/Intent;->getStringExtra(Ljava/lang/String;)Ljava/lang/String;

    .line 11
    .line 12
    .line 13
    move-result-object p1

    .line 14
    if-nez p1, :cond_0

    .line 15
    .line 16
    const-string p1, "\u626b\u7801"

    .line 17
    .line 18
    :cond_0
    invoke-virtual {p0}, Landroid/app/Activity;->getIntent()Landroid/content/Intent;

    .line 19
    .line 20
    .line 21
    move-result-object v0

    .line 22
    const-string v1, "hint"

    .line 23
    .line 24
    invoke-virtual {v0, v1}, Landroid/content/Intent;->getStringExtra(Ljava/lang/String;)Ljava/lang/String;

    .line 25
    .line 26
    .line 27
    move-result-object v0

    .line 28
    if-nez v0, :cond_1

    .line 29
    .line 30
    const-string v0, "\u628a\u7535\u8111\u4e0a\u7684\u4e8c\u7ef4\u7801\u653e\u8fdb\u6846\u5185"

    .line 31
    .line 32
    :cond_1
    invoke-virtual {p0}, Landroid/app/Activity;->getIntent()Landroid/content/Intent;

    .line 33
    .line 34
    .line 35
    move-result-object v1

    .line 36
    const-string v2, "close"

    .line 37
    .line 38
    invoke-virtual {v1, v2}, Landroid/content/Intent;->getStringExtra(Ljava/lang/String;)Ljava/lang/String;

    .line 39
    .line 40
    .line 41
    move-result-object v1

    .line 42
    if-nez v1, :cond_2

    .line 43
    .line 44
    const-string v1, "\u5173\u95ed"

    .line 45
    .line 46
    :cond_2
    invoke-virtual {p0}, Lh40;->getOnBackPressedDispatcher()Landroidx/activity/a;

    .line 47
    .line 48
    .line 49
    move-result-object v2

    .line 50
    new-instance v3, Lcom/dsh/mobile/QrScanActivity$onCreate$1;

    .line 51
    .line 52
    invoke-direct {v3, p0}, Lcom/dsh/mobile/QrScanActivity$onCreate$1;-><init>(Lcom/dsh/mobile/QrScanActivity;)V

    .line 53
    .line 54
    .line 55
    invoke-virtual {v2, p0, v3}, Landroidx/activity/a;->a(Ljl1;Luy1;)V

    .line 56
    .line 57
    .line 58
    invoke-static {}, Ljava/util/concurrent/Executors;->newSingleThreadExecutor()Ljava/util/concurrent/ExecutorService;

    .line 59
    .line 60
    .line 61
    move-result-object v2

    .line 62
    invoke-virtual {v2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 63
    .line 64
    .line 65
    iput-object v2, p0, Lcom/dsh/mobile/QrScanActivity;->executor:Ljava/util/concurrent/ExecutorService;

    .line 66
    .line 67
    new-instance v2, Lcom/google/mlkit/vision/barcode/BarcodeScannerOptions$Builder;

    .line 68
    .line 69
    invoke-direct {v2}, Lcom/google/mlkit/vision/barcode/BarcodeScannerOptions$Builder;-><init>()V

    .line 70
    .line 71
    .line 72
    const/16 v3, 0x100

    .line 73
    .line 74
    const/4 v4, 0x0

    .line 75
    new-array v5, v4, [I

    .line 76
    .line 77
    invoke-virtual {v2, v3, v5}, Lcom/google/mlkit/vision/barcode/BarcodeScannerOptions$Builder;->setBarcodeFormats(I[I)Lcom/google/mlkit/vision/barcode/BarcodeScannerOptions$Builder;

    .line 78
    .line 79
    .line 80
    move-result-object v2

    .line 81
    invoke-virtual {v2}, Lcom/google/mlkit/vision/barcode/BarcodeScannerOptions$Builder;->build()Lcom/google/mlkit/vision/barcode/BarcodeScannerOptions;

    .line 82
    .line 83
    .line 84
    move-result-object v2

    .line 85
    invoke-static {v2}, Lcom/google/mlkit/vision/barcode/BarcodeScanning;->getClient(Lcom/google/mlkit/vision/barcode/BarcodeScannerOptions;)Lcom/google/mlkit/vision/barcode/BarcodeScanner;

    .line 86
    .line 87
    .line 88
    move-result-object v2

    .line 89
    invoke-virtual {v2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 90
    .line 91
    .line 92
    iput-object v2, p0, Lcom/dsh/mobile/QrScanActivity;->scanner:Lcom/google/mlkit/vision/barcode/BarcodeScanner;

    .line 93
    .line 94
    new-instance v2, Lh52;

    .line 95
    .line 96
    invoke-direct {v2, p0}, Lh52;-><init>(Landroid/content/Context;)V

    .line 97
    .line 98
    .line 99
    new-instance v3, Landroid/widget/FrameLayout$LayoutParams;

    .line 100
    .line 101
    const/4 v5, -0x1

    .line 102
    invoke-direct {v3, v5, v5}, Landroid/widget/FrameLayout$LayoutParams;-><init>(II)V

    .line 103
    .line 104
    .line 105
    invoke-virtual {v2, v3}, Landroid/view/View;->setLayoutParams(Landroid/view/ViewGroup$LayoutParams;)V

    .line 106
    .line 107
    .line 108
    sget-object v3, Lf52;->X:Lf52;

    .line 109
    .line 110
    invoke-virtual {v2, v3}, Lh52;->setScaleType(Lf52;)V

    .line 111
    .line 112
    .line 113
    sget-object v3, Le52;->Y:Le52;

    .line 114
    .line 115
    invoke-virtual {v2, v3}, Lh52;->setImplementationMode(Le52;)V

    .line 116
    .line 117
    .line 118
    iput-object v2, p0, Lcom/dsh/mobile/QrScanActivity;->previewView:Lh52;

    .line 119
    .line 120
    new-instance v2, Landroid/widget/FrameLayout;

    .line 121
    .line 122
    invoke-direct {v2, p0}, Landroid/widget/FrameLayout;-><init>(Landroid/content/Context;)V

    .line 123
    .line 124
    .line 125
    new-instance v3, Landroid/widget/FrameLayout$LayoutParams;

    .line 126
    .line 127
    invoke-direct {v3, v5, v5}, Landroid/widget/FrameLayout$LayoutParams;-><init>(II)V

    .line 128
    .line 129
    .line 130
    invoke-virtual {v2, v3}, Landroid/view/View;->setLayoutParams(Landroid/view/ViewGroup$LayoutParams;)V

    .line 131
    .line 132
    .line 133
    invoke-virtual {v2, v4}, Landroid/view/View;->setClickable(Z)V

    .line 134
    .line 135
    .line 136
    iput-object v2, p0, Lcom/dsh/mobile/QrScanActivity;->chrome:Landroid/widget/FrameLayout;

    .line 137
    .line 138
    new-instance v2, Landroid/widget/TextView;

    .line 139
    .line 140
    invoke-direct {v2, p0}, Landroid/widget/TextView;-><init>(Landroid/content/Context;)V

    .line 141
    .line 142
    .line 143
    invoke-virtual {v2, v0}, Landroid/widget/TextView;->setText(Ljava/lang/CharSequence;)V

    .line 144
    .line 145
    .line 146
    invoke-virtual {v2, v5}, Landroid/widget/TextView;->setTextColor(I)V

    .line 147
    .line 148
    .line 149
    const/high16 v0, 0x41500000    # 13.0f

    .line 150
    .line 151
    invoke-virtual {v2, v0}, Landroid/widget/TextView;->setTextSize(F)V

    .line 152
    .line 153
    .line 154
    const/16 v0, 0x11

    .line 155
    .line 156
    invoke-virtual {v2, v0}, Landroid/widget/TextView;->setGravity(I)V

    .line 157
    .line 158
    .line 159
    const/high16 v3, 0x40400000    # 3.0f

    .line 160
    .line 161
    const/4 v4, 0x0

    .line 162
    const/high16 v6, 0x3f800000    # 1.0f

    .line 163
    .line 164
    const/high16 v7, -0x1000000

    .line 165
    .line 166
    invoke-virtual {v2, v3, v4, v6, v7}, Landroid/widget/TextView;->setShadowLayer(FFFI)V

    .line 167
    .line 168
    .line 169
    new-instance v8, Landroid/widget/FrameLayout$LayoutParams;

    .line 170
    .line 171
    const/4 v9, -0x2

    .line 172
    invoke-direct {v8, v9, v9}, Landroid/widget/FrameLayout$LayoutParams;-><init>(II)V

    .line 173
    .line 174
    .line 175
    const/16 v10, 0x51

    .line 176
    .line 177
    iput v10, v8, Landroid/widget/FrameLayout$LayoutParams;->gravity:I

    .line 178
    .line 179
    const/16 v10, 0x60

    .line 180
    .line 181
    iput v10, v8, Landroid/widget/FrameLayout$LayoutParams;->bottomMargin:I

    .line 182
    .line 183
    invoke-virtual {v2, v8}, Landroid/view/View;->setLayoutParams(Landroid/view/ViewGroup$LayoutParams;)V

    .line 184
    .line 185
    .line 186
    iput-object v2, p0, Lcom/dsh/mobile/QrScanActivity;->hintText:Landroid/widget/TextView;

    .line 187
    .line 188
    new-instance v2, Landroid/widget/TextView;

    .line 189
    .line 190
    invoke-direct {v2, p0}, Landroid/widget/TextView;-><init>(Landroid/content/Context;)V

    .line 191
    .line 192
    .line 193
    invoke-virtual {v2, v1}, Landroid/widget/TextView;->setText(Ljava/lang/CharSequence;)V

    .line 194
    .line 195
    .line 196
    invoke-virtual {v2, v5}, Landroid/widget/TextView;->setTextColor(I)V

    .line 197
    .line 198
    .line 199
    const/high16 v1, 0x41700000    # 15.0f

    .line 200
    .line 201
    invoke-virtual {v2, v1}, Landroid/widget/TextView;->setTextSize(F)V

    .line 202
    .line 203
    .line 204
    const/16 v1, 0x1c

    .line 205
    .line 206
    const/16 v8, 0x14

    .line 207
    .line 208
    invoke-virtual {v2, v1, v8, v1, v8}, Landroid/widget/TextView;->setPadding(IIII)V

    .line 209
    .line 210
    .line 211
    const/4 v1, 0x1

    .line 212
    invoke-virtual {v2, v1}, Landroid/view/View;->setClickable(Z)V

    .line 213
    .line 214
    .line 215
    new-instance v8, Lyz;

    .line 216
    .line 217
    const/4 v10, 0x4

    .line 218
    invoke-direct {v8, p0, v10}, Lyz;-><init>(Ljava/lang/Object;B)V

    .line 219
    .line 220
    .line 221
    invoke-virtual {v2, v8}, Landroid/view/View;->setOnClickListener(Landroid/view/View$OnClickListener;)V

    .line 222
    .line 223
    .line 224
    new-instance v8, Landroid/widget/FrameLayout$LayoutParams;

    .line 225
    .line 226
    invoke-direct {v8, v9, v9}, Landroid/widget/FrameLayout$LayoutParams;-><init>(II)V

    .line 227
    .line 228
    .line 229
    const v11, 0x800033

    .line 230
    .line 231
    .line 232
    iput v11, v8, Landroid/widget/FrameLayout$LayoutParams;->gravity:I

    .line 233
    .line 234
    const/16 v11, 0x8

    .line 235
    .line 236
    iput v11, v8, Landroid/widget/FrameLayout$LayoutParams;->topMargin:I

    .line 237
    .line 238
    iput v10, v8, Landroid/widget/FrameLayout$LayoutParams;->leftMargin:I

    .line 239
    .line 240
    new-instance v10, Landroid/widget/TextView;

    .line 241
    .line 242
    invoke-direct {v10, p0}, Landroid/widget/TextView;-><init>(Landroid/content/Context;)V

    .line 243
    .line 244
    .line 245
    invoke-virtual {v10, p1}, Landroid/widget/TextView;->setText(Ljava/lang/CharSequence;)V

    .line 246
    .line 247
    .line 248
    invoke-virtual {v10, v5}, Landroid/widget/TextView;->setTextColor(I)V

    .line 249
    .line 250
    .line 251
    const/high16 p1, 0x41800000    # 16.0f

    .line 252
    .line 253
    invoke-virtual {v10, p1}, Landroid/widget/TextView;->setTextSize(F)V

    .line 254
    .line 255
    .line 256
    invoke-virtual {v10, v0}, Landroid/widget/TextView;->setGravity(I)V

    .line 257
    .line 258
    .line 259
    invoke-virtual {v10, v3, v4, v6, v7}, Landroid/widget/TextView;->setShadowLayer(FFFI)V

    .line 260
    .line 261
    .line 262
    new-instance p1, Landroid/widget/FrameLayout$LayoutParams;

    .line 263
    .line 264
    invoke-direct {p1, v9, v9}, Landroid/widget/FrameLayout$LayoutParams;-><init>(II)V

    .line 265
    .line 266
    .line 267
    const/16 v0, 0x31

    .line 268
    .line 269
    iput v0, p1, Landroid/widget/FrameLayout$LayoutParams;->gravity:I

    .line 270
    .line 271
    const/16 v0, 0x18

    .line 272
    .line 273
    iput v0, p1, Landroid/widget/FrameLayout$LayoutParams;->topMargin:I

    .line 274
    .line 275
    invoke-virtual {v10, p1}, Landroid/view/View;->setLayoutParams(Landroid/view/ViewGroup$LayoutParams;)V

    .line 276
    .line 277
    .line 278
    iget-object p1, p0, Lcom/dsh/mobile/QrScanActivity;->chrome:Landroid/widget/FrameLayout;

    .line 279
    .line 280
    const/4 v0, 0x0

    .line 281
    const-string v3, "chrome"

    .line 282
    .line 283
    if-eqz p1, :cond_8

    .line 284
    .line 285
    invoke-virtual {p1, v2, v8}, Landroid/view/ViewGroup;->addView(Landroid/view/View;Landroid/view/ViewGroup$LayoutParams;)V

    .line 286
    .line 287
    .line 288
    iget-object p1, p0, Lcom/dsh/mobile/QrScanActivity;->chrome:Landroid/widget/FrameLayout;

    .line 289
    .line 290
    if-eqz p1, :cond_7

    .line 291
    .line 292
    invoke-virtual {p1, v10}, Landroid/view/ViewGroup;->addView(Landroid/view/View;)V

    .line 293
    .line 294
    .line 295
    iget-object p1, p0, Lcom/dsh/mobile/QrScanActivity;->chrome:Landroid/widget/FrameLayout;

    .line 296
    .line 297
    if-eqz p1, :cond_6

    .line 298
    .line 299
    iget-object v2, p0, Lcom/dsh/mobile/QrScanActivity;->hintText:Landroid/widget/TextView;

    .line 300
    .line 301
    if-eqz v2, :cond_5

    .line 302
    .line 303
    invoke-virtual {p1, v2}, Landroid/view/ViewGroup;->addView(Landroid/view/View;)V

    .line 304
    .line 305
    .line 306
    new-instance p1, Landroid/widget/FrameLayout;

    .line 307
    .line 308
    invoke-direct {p1, p0}, Landroid/widget/FrameLayout;-><init>(Landroid/content/Context;)V

    .line 309
    .line 310
    .line 311
    const v2, -0xf6f5f3

    .line 312
    .line 313
    .line 314
    invoke-virtual {p1, v2}, Landroid/view/View;->setBackgroundColor(I)V

    .line 315
    .line 316
    .line 317
    iget-object v2, p0, Lcom/dsh/mobile/QrScanActivity;->previewView:Lh52;

    .line 318
    .line 319
    if-eqz v2, :cond_4

    .line 320
    .line 321
    invoke-virtual {p1, v2}, Landroid/view/ViewGroup;->addView(Landroid/view/View;)V

    .line 322
    .line 323
    .line 324
    iget-object v2, p0, Lcom/dsh/mobile/QrScanActivity;->chrome:Landroid/widget/FrameLayout;

    .line 325
    .line 326
    if-eqz v2, :cond_3

    .line 327
    .line 328
    invoke-virtual {p1, v2}, Landroid/view/ViewGroup;->addView(Landroid/view/View;)V

    .line 329
    .line 330
    .line 331
    invoke-virtual {p0, p1}, Lh40;->setContentView(Landroid/view/View;)V

    .line 332
    .line 333
    .line 334
    new-instance v0, Landroid/view/ScaleGestureDetector;

    .line 335
    .line 336
    new-instance v2, Lcom/dsh/mobile/QrScanActivity$onCreate$scaleDetector$1;

    .line 337
    .line 338
    invoke-direct {v2, p0}, Lcom/dsh/mobile/QrScanActivity$onCreate$scaleDetector$1;-><init>(Lcom/dsh/mobile/QrScanActivity;)V

    .line 339
    .line 340
    .line 341
    invoke-direct {v0, p0, v2}, Landroid/view/ScaleGestureDetector;-><init>(Landroid/content/Context;Landroid/view/ScaleGestureDetector$OnScaleGestureListener;)V

    .line 342
    .line 343
    .line 344
    new-instance v2, Lk72;

    .line 345
    .line 346
    invoke-direct {v2, v0, p0, v1}, Lk72;-><init>(Ljava/lang/Object;Landroid/view/KeyEvent$Callback;B)V

    .line 347
    .line 348
    .line 349
    invoke-virtual {p1, v2}, Landroid/view/View;->setOnTouchListener(Landroid/view/View$OnTouchListener;)V

    .line 350
    .line 351
    .line 352
    return-void

    .line 353
    :cond_3
    invoke-static {v3}, Lag1;->j(Ljava/lang/String;)V

    .line 354
    .line 355
    .line 356
    throw v0

    .line 357
    :cond_4
    const-string p0, "previewView"

    .line 358
    .line 359
    invoke-static {p0}, Lag1;->j(Ljava/lang/String;)V

    .line 360
    .line 361
    .line 362
    throw v0

    .line 363
    :cond_5
    const-string p0, "hintText"

    .line 364
    .line 365
    invoke-static {p0}, Lag1;->j(Ljava/lang/String;)V

    .line 366
    .line 367
    .line 368
    throw v0

    .line 369
    :cond_6
    invoke-static {v3}, Lag1;->j(Ljava/lang/String;)V

    .line 370
    .line 371
    .line 372
    throw v0

    .line 373
    :cond_7
    invoke-static {v3}, Lag1;->j(Ljava/lang/String;)V

    .line 374
    .line 375
    .line 376
    throw v0

    .line 377
    :cond_8
    invoke-static {v3}, Lag1;->j(Ljava/lang/String;)V

    .line 378
    .line 379
    .line 380
    throw v0
.end method

.method public onDestroy()V
    .locals 2

    .line 1
    invoke-super {p0}, Landroid/app/Activity;->onDestroy()V

    .line 2
    .line 3
    .line 4
    :try_start_0
    iget-object v0, p0, Lcom/dsh/mobile/QrScanActivity;->cameraProvider:Lu52;

    .line 5
    .line 6
    if-eqz v0, :cond_0

    .line 7
    .line 8
    iget-object v0, v0, Lu52;->W:Lcl1;

    .line 9
    .line 10
    invoke-virtual {v0}, Lcl1;->o()V
    :try_end_0
    .catch Ljava/lang/Exception; {:try_start_0 .. :try_end_0} :catch_0

    .line 11
    .line 12
    .line 13
    :catch_0
    :cond_0
    iget-object v0, p0, Lcom/dsh/mobile/QrScanActivity;->scanner:Lcom/google/mlkit/vision/barcode/BarcodeScanner;

    .line 14
    .line 15
    const/4 v1, 0x0

    .line 16
    if-eqz v0, :cond_2

    .line 17
    .line 18
    invoke-interface {v0}, Lcom/google/mlkit/vision/barcode/BarcodeScanner;->close()V

    .line 19
    .line 20
    .line 21
    iget-object p0, p0, Lcom/dsh/mobile/QrScanActivity;->executor:Ljava/util/concurrent/ExecutorService;

    .line 22
    .line 23
    if-eqz p0, :cond_1

    .line 24
    .line 25
    invoke-interface {p0}, Ljava/util/concurrent/ExecutorService;->shutdown()V

    .line 26
    .line 27
    .line 28
    return-void

    .line 29
    :cond_1
    const-string p0, "executor"

    .line 30
    .line 31
    invoke-static {p0}, Lag1;->j(Ljava/lang/String;)V

    .line 32
    .line 33
    .line 34
    throw v1

    .line 35
    :cond_2
    const-string p0, "scanner"

    .line 36
    .line 37
    invoke-static {p0}, Lag1;->j(Ljava/lang/String;)V

    .line 38
    .line 39
    .line 40
    throw v1
.end method

.method public onStart()V
    .locals 1

    .line 1
    invoke-super {p0}, Landroid/app/Activity;->onStart()V

    .line 2
    .line 3
    .line 4
    invoke-direct {p0}, Lcom/dsh/mobile/QrScanActivity;->hasCamera()Z

    .line 5
    .line 6
    .line 7
    move-result v0

    .line 8
    if-nez v0, :cond_0

    .line 9
    .line 10
    iget-object p0, p0, Lcom/dsh/mobile/QrScanActivity;->cameraPermission:Landroidx/activity/result/ActivityResultLauncher;

    .line 11
    .line 12
    const-string v0, "android.permission.CAMERA"

    .line 13
    .line 14
    invoke-virtual {p0, v0}, Landroidx/activity/result/ActivityResultLauncher;->launch(Ljava/lang/Object;)V

    .line 15
    .line 16
    .line 17
    return-void

    .line 18
    :cond_0
    invoke-direct {p0}, Lcom/dsh/mobile/QrScanActivity;->startCamera()V

    .line 19
    .line 20
    .line 21
    return-void
.end method
