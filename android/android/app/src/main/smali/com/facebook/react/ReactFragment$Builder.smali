.class public final Lcom/facebook/react/ReactFragment$Builder;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# annotations
.annotation system Ldalvik/annotation/EnclosingClass;
    value = Lcom/facebook/react/ReactFragment;
.end annotation

.annotation system Ldalvik/annotation/InnerClass;
    accessFlags = 0x19
    name = "Builder"
.end annotation


# instance fields
.field private componentName:Ljava/lang/String;

.field private fabricEnabled:Z

.field private launchOptions:Landroid/os/Bundle;


# direct methods
.method public constructor <init>()V
    .locals 1

    .line 1
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 2
    .line 3
    .line 4
    const/4 v0, 0x1

    .line 5
    iput-boolean v0, p0, Lcom/facebook/react/ReactFragment$Builder;->fabricEnabled:Z

    .line 6
    .line 7
    return-void
.end method

.method public static synthetic getFabricEnabled$annotations()V
    .locals 0

    .line 1
    return-void
.end method


# virtual methods
.method public final build()Lcom/facebook/react/ReactFragment;
    .locals 2

    .line 1
    sget-object v0, Lcom/facebook/react/ReactFragment;->Companion:Lcom/facebook/react/ReactFragment$Companion;

    .line 2
    .line 3
    iget-object v1, p0, Lcom/facebook/react/ReactFragment$Builder;->componentName:Ljava/lang/String;

    .line 4
    .line 5
    iget-object p0, p0, Lcom/facebook/react/ReactFragment$Builder;->launchOptions:Landroid/os/Bundle;

    .line 6
    .line 7
    invoke-static {v0, v1, p0}, Lcom/facebook/react/ReactFragment$Companion;->access$newInstance(Lcom/facebook/react/ReactFragment$Companion;Ljava/lang/String;Landroid/os/Bundle;)Lcom/facebook/react/ReactFragment;

    .line 8
    .line 9
    .line 10
    move-result-object p0

    .line 11
    return-object p0
.end method

.method public final getComponentName()Ljava/lang/String;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/facebook/react/ReactFragment$Builder;->componentName:Ljava/lang/String;

    .line 2
    .line 3
    return-object p0
.end method

.method public final getFabricEnabled()Z
    .locals 0

    .line 1
    iget-boolean p0, p0, Lcom/facebook/react/ReactFragment$Builder;->fabricEnabled:Z

    .line 2
    .line 3
    return p0
.end method

.method public final getLaunchOptions()Landroid/os/Bundle;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/facebook/react/ReactFragment$Builder;->launchOptions:Landroid/os/Bundle;

    .line 2
    .line 3
    return-object p0
.end method

.method public final setComponentName(Ljava/lang/String;)Lcom/facebook/react/ReactFragment$Builder;
    .locals 0

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    iput-object p1, p0, Lcom/facebook/react/ReactFragment$Builder;->componentName:Ljava/lang/String;

    .line 5
    .line 6
    return-object p0
.end method

.method public final setComponentName(Ljava/lang/String;)V
    .locals 0

    .line 7
    iput-object p1, p0, Lcom/facebook/react/ReactFragment$Builder;->componentName:Ljava/lang/String;

    return-void
.end method

.method public final setFabricEnabled(Z)Lcom/facebook/react/ReactFragment$Builder;
    .locals 0

    .line 4
    return-object p0
.end method

.method public final setFabricEnabled(Z)V
    .locals 0

    .line 1
    iput-boolean p1, p0, Lcom/facebook/react/ReactFragment$Builder;->fabricEnabled:Z

    .line 2
    .line 3
    return-void
.end method

.method public final setLaunchOptions(Landroid/os/Bundle;)Lcom/facebook/react/ReactFragment$Builder;
    .locals 0

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    iput-object p1, p0, Lcom/facebook/react/ReactFragment$Builder;->launchOptions:Landroid/os/Bundle;

    .line 5
    .line 6
    return-object p0
.end method

.method public final setLaunchOptions(Landroid/os/Bundle;)V
    .locals 0

    .line 7
    iput-object p1, p0, Lcom/facebook/react/ReactFragment$Builder;->launchOptions:Landroid/os/Bundle;

    return-void
.end method
