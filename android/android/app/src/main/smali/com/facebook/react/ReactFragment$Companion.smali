.class public final Lcom/facebook/react/ReactFragment$Companion;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# annotations
.annotation system Ldalvik/annotation/EnclosingClass;
    value = Lcom/facebook/react/ReactFragment;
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
    invoke-direct {p0}, Lcom/facebook/react/ReactFragment$Companion;-><init>()V

    .line 2
    .line 3
    .line 4
    return-void
.end method

.method public static final synthetic access$newInstance(Lcom/facebook/react/ReactFragment$Companion;Ljava/lang/String;Landroid/os/Bundle;)Lcom/facebook/react/ReactFragment;
    .locals 0

    .line 1
    invoke-direct {p0, p1, p2}, Lcom/facebook/react/ReactFragment$Companion;->newInstance(Ljava/lang/String;Landroid/os/Bundle;)Lcom/facebook/react/ReactFragment;

    .line 2
    .line 3
    .line 4
    move-result-object p0

    .line 5
    return-object p0
.end method

.method public static synthetic getARG_DISABLE_HOST_LIFECYCLE_EVENTS$annotations()V
    .locals 0

    .line 1
    return-void
.end method

.method public static synthetic getARG_FABRIC_ENABLED$annotations()V
    .locals 0

    .line 1
    return-void
.end method

.method private final newInstance(Ljava/lang/String;Landroid/os/Bundle;)Lcom/facebook/react/ReactFragment;
    .locals 1

    .line 1
    new-instance p0, Landroid/os/Bundle;

    .line 2
    .line 3
    invoke-direct {p0}, Landroid/os/Bundle;-><init>()V

    .line 4
    .line 5
    .line 6
    const-string v0, "arg_component_name"

    .line 7
    .line 8
    invoke-virtual {p0, v0, p1}, Landroid/os/BaseBundle;->putString(Ljava/lang/String;Ljava/lang/String;)V

    .line 9
    .line 10
    .line 11
    const-string p1, "arg_launch_options"

    .line 12
    .line 13
    invoke-virtual {p0, p1, p2}, Landroid/os/Bundle;->putBundle(Ljava/lang/String;Landroid/os/Bundle;)V

    .line 14
    .line 15
    .line 16
    const-string p1, "arg_fabric_enabled"

    .line 17
    .line 18
    const/4 p2, 0x1

    .line 19
    invoke-virtual {p0, p1, p2}, Landroid/os/BaseBundle;->putBoolean(Ljava/lang/String;Z)V

    .line 20
    .line 21
    .line 22
    new-instance p1, Lcom/facebook/react/ReactFragment;

    .line 23
    .line 24
    invoke-direct {p1}, Lcom/facebook/react/ReactFragment;-><init>()V

    .line 25
    .line 26
    .line 27
    invoke-virtual {p1, p0}, Landroidx/fragment/app/Fragment;->setArguments(Landroid/os/Bundle;)V

    .line 28
    .line 29
    .line 30
    return-object p1
.end method
