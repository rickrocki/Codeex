.class public final Lcom/dsh/mobile/DownloaderModule$Companion;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# annotations
.annotation system Ldalvik/annotation/EnclosingClass;
    value = Lcom/dsh/mobile/DownloaderModule;
.end annotation

.annotation system Ldalvik/annotation/InnerClass;
    accessFlags = 0x19
    name = "Companion"
.end annotation


# direct methods
.method private constructor <init>()V
    .locals 0

    .line 5
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    return-void
.end method

.method public synthetic constructor <init>(Lkotlin/jvm/internal/DefaultConstructorMarker;)V
    .locals 0

    .line 1
    invoke-direct {p0}, Lcom/dsh/mobile/DownloaderModule$Companion;-><init>()V

    .line 2
    .line 3
    .line 4
    return-void
.end method


# virtual methods
.method public final abortAllForQuota$com_dsh_mobile_app_directRelease()V
    .locals 0

    .line 1
    invoke-static {}, Lcom/dsh/mobile/DownloaderModule;->access$getActive$cp()Lcom/dsh/mobile/DownloaderModule;

    .line 2
    .line 3
    .line 4
    move-result-object p0

    .line 5
    if-eqz p0, :cond_0

    .line 6
    .line 7
    invoke-static {p0}, Lcom/dsh/mobile/DownloaderModule;->access$abortAllForQuotaInternal(Lcom/dsh/mobile/DownloaderModule;)V

    .line 8
    .line 9
    .line 10
    :cond_0
    return-void
.end method
