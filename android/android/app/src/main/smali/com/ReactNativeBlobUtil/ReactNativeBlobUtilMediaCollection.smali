.class public final Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilMediaCollection;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# annotations
.annotation system Ldalvik/annotation/MemberClasses;
    value = {
        Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilMediaCollection$Companion;,
        Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilMediaCollection$MediaType;,
        Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilMediaCollection$ScaleOptions;
    }
.end annotation


# static fields
.field public static final Companion:Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilMediaCollection$Companion;


# direct methods
.method static constructor <clinit>()V
    .locals 2

    .line 1
    new-instance v0, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilMediaCollection$Companion;

    .line 2
    .line 3
    const/4 v1, 0x0

    .line 4
    invoke-direct {v0, v1}, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilMediaCollection$Companion;-><init>(Lkotlin/jvm/internal/DefaultConstructorMarker;)V

    .line 5
    .line 6
    .line 7
    sput-object v0, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilMediaCollection;->Companion:Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilMediaCollection$Companion;

    .line 8
    .line 9
    return-void
.end method

.method public constructor <init>()V
    .locals 0

    .line 1
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 2
    .line 3
    .line 4
    return-void
.end method

.method public static final copyToInternal(Landroid/net/Uri;Ljava/lang/String;Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilMediaCollection$ScaleOptions;Lcom/facebook/react/bridge/Promise;)V
    .locals 1

    .line 1
    sget-object v0, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilMediaCollection;->Companion:Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilMediaCollection$Companion;

    .line 2
    .line 3
    invoke-virtual {v0, p0, p1, p2, p3}, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilMediaCollection$Companion;->copyToInternal(Landroid/net/Uri;Ljava/lang/String;Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilMediaCollection$ScaleOptions;Lcom/facebook/react/bridge/Promise;)V

    .line 4
    .line 5
    .line 6
    return-void
.end method

.method public static final copyToInternal(Landroid/net/Uri;Ljava/lang/String;Lcom/facebook/react/bridge/Promise;)V
    .locals 1

    .line 7
    sget-object v0, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilMediaCollection;->Companion:Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilMediaCollection$Companion;

    invoke-virtual {v0, p0, p1, p2}, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilMediaCollection$Companion;->copyToInternal(Landroid/net/Uri;Ljava/lang/String;Lcom/facebook/react/bridge/Promise;)V

    return-void
.end method

.method public static final createNewMediaFile(Lcom/ReactNativeBlobUtil/Utils/FileDescription;Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilMediaCollection$MediaType;Lcom/facebook/react/bridge/ReactApplicationContext;)Landroid/net/Uri;
    .locals 1

    .line 1
    sget-object v0, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilMediaCollection;->Companion:Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilMediaCollection$Companion;

    .line 2
    .line 3
    invoke-virtual {v0, p0, p1, p2}, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilMediaCollection$Companion;->createNewMediaFile(Lcom/ReactNativeBlobUtil/Utils/FileDescription;Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilMediaCollection$MediaType;Lcom/facebook/react/bridge/ReactApplicationContext;)Landroid/net/Uri;

    .line 4
    .line 5
    .line 6
    move-result-object p0

    .line 7
    return-object p0
.end method

.method public static final fitWithin(IIII)Li12;
    .locals 1
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "(IIII)",
            "Li12;"
        }
    .end annotation

    .line 1
    sget-object v0, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilMediaCollection;->Companion:Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilMediaCollection$Companion;

    .line 2
    .line 3
    invoke-virtual {v0, p0, p1, p2, p3}, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilMediaCollection$Companion;->fitWithin(IIII)Li12;

    .line 4
    .line 5
    .line 6
    move-result-object p0

    .line 7
    return-object p0
.end method

.method public static final getBlob(Landroid/net/Uri;Ljava/lang/String;Lcom/facebook/react/bridge/Promise;)V
    .locals 1

    .line 1
    sget-object v0, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilMediaCollection;->Companion:Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilMediaCollection$Companion;

    .line 2
    .line 3
    invoke-virtual {v0, p0, p1, p2}, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilMediaCollection$Companion;->getBlob(Landroid/net/Uri;Ljava/lang/String;Lcom/facebook/react/bridge/Promise;)V

    .line 4
    .line 5
    .line 6
    return-void
.end method

.method public static final hasParentSegment$com_dsh_mobile_react_native_blob_util_release(Ljava/lang/String;)Z
    .locals 1

    .line 1
    sget-object v0, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilMediaCollection;->Companion:Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilMediaCollection$Companion;

    .line 2
    .line 3
    invoke-virtual {v0, p0}, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilMediaCollection$Companion;->hasParentSegment$com_dsh_mobile_react_native_blob_util_release(Ljava/lang/String;)Z

    .line 4
    .line 5
    .line 6
    move-result p0

    .line 7
    return p0
.end method

.method public static final sampleSize(IIII)I
    .locals 1

    .line 1
    sget-object v0, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilMediaCollection;->Companion:Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilMediaCollection$Companion;

    .line 2
    .line 3
    invoke-virtual {v0, p0, p1, p2, p3}, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilMediaCollection$Companion;->sampleSize(IIII)I

    .line 4
    .line 5
    .line 6
    move-result p0

    .line 7
    return p0
.end method

.method public static final writeToMediaFile(Landroid/net/Uri;Ljava/lang/String;ZLcom/facebook/react/bridge/Promise;Lcom/facebook/react/bridge/ReactApplicationContext;)Z
    .locals 6

    .line 1
    sget-object v0, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilMediaCollection;->Companion:Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilMediaCollection$Companion;

    .line 2
    .line 3
    move-object v1, p0

    .line 4
    move-object v2, p1

    .line 5
    move v3, p2

    .line 6
    move-object v4, p3

    .line 7
    move-object v5, p4

    .line 8
    invoke-virtual/range {v0 .. v5}, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilMediaCollection$Companion;->writeToMediaFile(Landroid/net/Uri;Ljava/lang/String;ZLcom/facebook/react/bridge/Promise;Lcom/facebook/react/bridge/ReactApplicationContext;)Z

    .line 9
    .line 10
    .line 11
    move-result p0

    .line 12
    return p0
.end method
