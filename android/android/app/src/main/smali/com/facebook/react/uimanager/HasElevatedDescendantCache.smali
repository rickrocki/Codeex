.class public interface abstract Lcom/facebook/react/uimanager/HasElevatedDescendantCache;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# annotations
.annotation system Ldalvik/annotation/MemberClasses;
    value = {
        Lcom/facebook/react/uimanager/HasElevatedDescendantCache$Companion;
    }
.end annotation


# static fields
.field public static final Companion:Lcom/facebook/react/uimanager/HasElevatedDescendantCache$Companion;


# direct methods
.method static constructor <clinit>()V
    .locals 1

    .line 1
    sget-object v0, Lcom/facebook/react/uimanager/HasElevatedDescendantCache$Companion;->$$INSTANCE:Lcom/facebook/react/uimanager/HasElevatedDescendantCache$Companion;

    .line 2
    .line 3
    sput-object v0, Lcom/facebook/react/uimanager/HasElevatedDescendantCache;->Companion:Lcom/facebook/react/uimanager/HasElevatedDescendantCache$Companion;

    .line 4
    .line 5
    return-void
.end method

.method public static invalidateAncestors(Landroid/view/ViewParent;)V
    .locals 1

    .line 1
    sget-object v0, Lcom/facebook/react/uimanager/HasElevatedDescendantCache;->Companion:Lcom/facebook/react/uimanager/HasElevatedDescendantCache$Companion;

    .line 2
    .line 3
    invoke-virtual {v0, p0}, Lcom/facebook/react/uimanager/HasElevatedDescendantCache$Companion;->invalidateAncestors(Landroid/view/ViewParent;)V

    .line 4
    .line 5
    .line 6
    return-void
.end method


# virtual methods
.method public abstract invalidateElevatedDescendantCache()Z
.end method
